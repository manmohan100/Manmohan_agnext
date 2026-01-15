const { Task, User } = require('../models');
const { Op } = require('sequelize');

// Get all tasks with filtering and sorting
exports.getAllTasks = async (req, res) => {
    try {
        const { status, priority, search, sortBy } = req.query;
        const whereClause = { userId: req.user.id };

        if (status) whereClause.status = status;
        if (priority) whereClause.priority = priority;
        if (search) {
            whereClause[Op.or] = [
                { title: { [Op.like]: `%${search}%` } },
                { description: { [Op.like]: `%${search}%` } }
            ];
        }

        const order = [];
        if (sortBy === 'dueDate') {
            order.push(['dueDate', 'ASC']);
        } else {
            order.push(['createdAt', 'DESC']);
        }

        const tasks = await Task.findAll({
            where: whereClause,
            order: order,
        });

        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching tasks', error: error.message });
    }
};

// Create a new task
exports.createTask = async (req, res) => {
    try {
        const { title, description, category, priority, status, dueDate } = req.body;

        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }

        const task = await Task.create({
            title,
            description,
            category,
            priority,
            status,
            dueDate,
            userId: req.user.id
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Error creating task', error: error.message });
    }
};

// Get a specific task
exports.getTaskById = async (req, res) => {
    try {
        const task = await Task.findOne({
            where: { id: req.params.id, userId: req.user.id }
        });

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching task', error: error.message });
    }
};

// Update a task
exports.updateTask = async (req, res) => {
    try {
        const task = await Task.findOne({
            where: { id: req.params.id, userId: req.user.id }
        });

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        await task.update(req.body);
        res.json(task);
    } catch (error) {
        res.status(500).json({ message: 'Error updating task', error: error.message });
    }
};

// Delete a task
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findOne({
            where: { id: req.params.id, userId: req.user.id }
        });

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        await task.destroy();
        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting task', error: error.message });
    }
};

// Get task statistics
exports.getTaskStats = async (req, res) => {
    try {
        const userId = req.user.id; // Use correct user ID

        const totalCallback = await Task.count({ where: { userId } });
        const completedCallback = await Task.count({ where: { userId, status: 'Completed' } });
        const pendingCallback = await Task.count({ where: { userId, status: 'Pending' } });
        const inProgressCallback = await Task.count({ where: { userId, status: 'In Progress' } });

        const highPriorityCallback = await Task.count({ where: { userId, priority: 'High' } });

        res.json({
            totalTasks: totalCallback,
            completedTasks: completedCallback,
            pendingTasks: pendingCallback,
            inProgressTasks: inProgressCallback,
            highPriorityTasks: highPriorityCallback
        });

    } catch (error) {
        res.status(500).json({ message: 'Error fetching stats', error: error.message });
    }
};

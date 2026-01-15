const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware); // Protect all task routes

router.get('/', taskController.getAllTasks);
router.post('/', taskController.createTask);
router.get('/stats', taskController.getTaskStats); // Specific route before generic :id
router.get('/:id', taskController.getTaskById);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;

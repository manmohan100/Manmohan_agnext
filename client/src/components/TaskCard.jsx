import React from 'react';
import { Calendar, Clock, Edit2, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import { format } from 'date-fns';

const TaskCard = ({ task, onEdit, onDelete }) => {
    const priorityColors = {
        High: 'bg-red-100 text-red-800',
        Medium: 'bg-yellow-100 text-yellow-800',
        Low: 'bg-green-100 text-green-800',
    };

    const statusColors = {
        Completed: 'bg-green-100 text-green-800',
        'In Progress': 'bg-blue-100 text-blue-800',
        Pending: 'bg-gray-100 text-gray-800',
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-2">
                <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                        <span className={clsx('px-2 py-0.5 rounded-full text-xs font-medium', priorityColors[task.priority])}>
                            {task.priority}
                        </span>
                        <span className={clsx('px-2 py-0.5 rounded-full text-xs font-medium', statusColors[task.status])}>
                            {task.status}
                        </span>
                        {task.category && (
                            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
                                {task.category}
                            </span>
                        )}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                </div>
                <div className="flex space-x-2">
                    <button onClick={() => onEdit(task)} className="text-gray-400 hover:text-indigo-600 transition-colors">
                        <Edit2 size={16} />
                    </button>
                    <button onClick={() => onDelete(task.id)} className="text-gray-400 hover:text-red-600 transition-colors">
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>

            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{task.description}</p>

            <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-100">
                <div className="flex items-center">
                    <Clock size={14} className="mr-1" />
                    <span>Created: {format(new Date(task.createdAt), 'MMM d, yyyy')}</span>
                </div>
                {task.dueDate && (
                    <div className={clsx("flex items-center font-medium", new Date(task.dueDate) < new Date() && task.status !== 'Completed' ? "text-red-600" : "text-gray-500")}>
                        <Calendar size={14} className="mr-1" />
                        <span>Due: {format(new Date(task.dueDate), 'MMM d, yyyy')}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TaskCard;

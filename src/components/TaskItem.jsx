import React from 'react';
import { Check, Trash2, Edit2 } from 'lucide-react';

/**
 * TaskItem Component
 * Displays a single task with options to complete, edit, or delete.
 */
const TaskItem = ({ task, onToggleComplete, onDelete, onEdit }) => {
    return (
        <div className={`task-item glass-container ${task.completed ? 'completed' : ''}`}>
            <div
                className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                onClick={() => onToggleComplete(task.id)}
            >
                {task.completed && <Check size={16} color="white" />}
            </div>

            <div className="task-content">
                <h3 className="task-title">{task.name}</h3>
                <p className="task-desc">{task.description}</p>
            </div>

            <div className="task-actions">
                <button
                    className="action-btn"
                    onClick={() => onEdit(task)}
                    title="Edit Task"
                >
                    <Edit2 size={18} />
                </button>
                <button
                    className="action-btn delete"
                    onClick={() => onDelete(task.id)}
                    title="Delete Task"
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </div>
    );
};

export default TaskItem;

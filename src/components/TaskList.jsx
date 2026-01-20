import React from 'react';
import TaskItem from './TaskItem';
import { ClipboardList } from 'lucide-react';

/**
 * TaskList Component
 * Renders a list of TaskItem components or an empty state message.
 */
const TaskList = ({ tasks, onToggleComplete, onDelete, onEdit }) => {
    if (tasks.length === 0) {
        return (
            <div className="empty-state glass-container">
                <ClipboardList size={48} />
                <h3>No tasks found</h3>
                <p>Start by adding some tasks to your list!</p>
            </div>
        );
    }

    return (
        <div className="task-list">
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggleComplete={onToggleComplete}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </div>
    );
};

export default TaskList;

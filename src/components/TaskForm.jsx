import React, { useState, useEffect } from 'react';
import { PlusCircle, Save } from 'lucide-react';

/**
 * TaskForm Component
 * Used for both adding a new task and editing an existing one.
 * Includes validation for name and description fields.
 */
const TaskForm = ({ onSubmit, initialData = null, isEditing = false }) => {
  const [task, setTask] = useState({ name: '', description: '' });
  const [errors, setErrors] = useState({ name: false, description: false });

  // Update form if initialData changes (for editing)
  useEffect(() => {
    if (initialData) {
      setTask(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (value.trim()) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple validation
    const newErrors = {
      name: !task.name.trim(),
      description: !task.description.trim(),
    };

    if (newErrors.name || newErrors.description) {
      setErrors(newErrors);
      return;
    }

    onSubmit(task);
    
    // Reset form if not editing
    if (!isEditing) {
      setTask({ name: '', description: '' });
    }
  };

  return (
    <form className={`task-form glass-container ${isEditing ? 'editing' : ''}`} onSubmit={handleSubmit}>
      <div className="input-group">
        <div>
          <input
            type="text"
            name="name"
            placeholder="Task Name"
            className="input-field"
            value={task.name}
            onChange={handleChange}
            style={errors.name ? { borderColor: 'var(--danger)' } : {}}
          />
          {errors.name && <p className="error-msg">Task name is required</p>}
        </div>
        
        <div>
          <textarea
            name="description"
            placeholder="Description"
            className="input-field"
            rows="2"
            value={task.description}
            onChange={handleChange}
            style={errors.description ? { borderColor: 'var(--danger)' } : {}}
          />
          {errors.description && <p className="error-msg">Description is required</p>}
        </div>

        <button type="submit" className="submit-btn">
          {isEditing ? (
            <>
              <Save size={20} /> Update Task
            </>
          ) : (
            <>
              <PlusCircle size={20} /> Add Task
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;

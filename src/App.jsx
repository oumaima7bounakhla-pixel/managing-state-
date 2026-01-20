import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Modal from './components/Modal';
import './App.css';

/**
 * Main App Component
 * Manages the state of the task list and application logic.
 */
function App() {
  // Initialize tasks from localStorage or empty array
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'
  const [editingTask, setEditingTask] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // Persistence: Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Handler to add a new task
  const addTask = (taskData) => {
    const newTask = {
      ...taskData,
      id: Date.now().toString(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
  };

  // Handler to update an existing task
  const updateTask = (updatedTask) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
    setIsEditModalOpen(false);
    setEditingTask(null);
  };

  // Handler to toggle task completion status
  const toggleComplete = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  // Handler to start deleting a task (shows confirmation)
  const initiateDelete = (id) => {
    setTaskToDelete(id);
    setIsDeleteModalOpen(true);
  };

  // Final confirmation to delete a task
  const confirmDelete = () => {
    setTasks(tasks.filter(t => t.id !== taskToDelete));
    setIsDeleteModalOpen(false);
    setTaskToDelete(null);
  };

  // Handler to start editing a task
  const initiateEdit = (task) => {
    setEditingTask(task);
    setIsEditModalOpen(true);
  };

  // Filter tasks based on selected filter
  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div className="app-container">
      <header>
        <h1>Task Master</h1>
        <p>Stay organized and boost your productivity</p>
      </header>

      <main>
        {/* Add Task Section */}
        <TaskForm onSubmit={addTask} />

        {/* Filters Section */}
        <div className="filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Tasks
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        {/* Task List Section */}
        <TaskList
          tasks={filteredTasks}
          onToggleComplete={toggleComplete}
          onDelete={initiateDelete}
          onEdit={initiateEdit}
        />
      </main>

      {/* Edit Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Task"
      >
        <TaskForm
          onSubmit={updateTask}
          initialData={editingTask}
          isEditing={true}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
      >
        <div style={{ textAlign: 'center' }}>
          <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>
            Are you sure you want to delete this task? This action cannot be undone.
          </p>
          <div className="modal-actions">
            <button className="btn-secondary" onClick={() => setIsDeleteModalOpen(false)}>
              Cancel
            </button>
            <button className="btn-danger" onClick={confirmDelete}>
              Delete Task
            </button>
          </div>
        </div>
      </Modal>

      <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        Built with React & Lucide-react
      </footer>
    </div>
  );
}

export default App;

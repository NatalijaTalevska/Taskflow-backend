// src/components/TaskModal.jsx
import React, { useState, useEffect } from 'react';
import { X, Plus } from 'lucide-react';
import axios from 'axios';

const TaskModal = ({ onClose, onTaskCreated, editingTask }) => {
  const [status, setStatus] = useState('in-progress');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('High');
  const [dueDate, setDueDate] = useState('');

  // Ако edit, пополнуваме полето со постоечките вредности
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || '');
      setDescription(editingTask.description || '');
      setPriority(editingTask.priority || 'High');
      setDueDate(editingTask.dueDate ? editingTask.dueDate.slice(0,10) : ''); // format YYYY-MM-DD
      setStatus(editingTask.completed ? 'completed' : 'in-progress');
    } else {
      setTitle('');
      setDescription('');
      setPriority('High');
      setDueDate('');
      setStatus('in-progress');
    }
  }, [editingTask]);

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');

      if (editingTask) {
        // Update
        const { data } = await axios.put(
          `http://localhost:4000/api/tasks/${editingTask._id}`,
          { title, description, priority, dueDate, completed: status === 'completed' },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        onTaskCreated && onTaskCreated(data); // апдејтираме dashboard
      } else {
        // Create
        const { data } = await axios.post(
          'http://localhost:4000/api/tasks',
          { title, description, priority, dueDate, completed: status === 'completed' },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        onTaskCreated && onTaskCreated(data);
      }

      onClose();
    } catch (error) {
      console.error('Task save failed', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-xl">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold flex items-center gap-2">
            {editingTask ? 'Edit Task' : <><Plus size={18} className="text-purple-600" /> Create New Task</>}
          </h2>
          <button onClick={onClose}>
            <X className="text-gray-400 hover:text-gray-600 transition" />
          </button>
        </div>

        {/* TITLE */}
        <div className="mb-4">
          <label className="text-sm text-gray-600 mb-1 block">Task Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="Task1"
            className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:ring-2 focus:ring-purple-400 focus:outline-none transition"
          />
        </div>

        {/* DESCRIPTION */}
        <div className="mb-4">
          <label className="text-sm text-gray-600 mb-1 block">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Describe your task"
            className="w-full border border-gray-200 rounded-xl px-3 py-2 resize-none focus:ring-2 focus:ring-purple-400 focus:outline-none transition"
          />
        </div>

        {/* PRIORITY + DATE */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:ring-2 focus:ring-purple-400 focus:outline-none transition"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600 mb-1 block">Due Date</label>
            <input
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              type="date"
              className="w-full border border-gray-200 rounded-xl px-3 py-2 focus:ring-2 focus:ring-purple-400 focus:outline-none transition"
            />
          </div>
        </div>

        {/* STATUS */}
        <div className="mb-6">
          <label className="text-sm text-gray-600 block mb-2">Status</label>
          <div className="flex items-center gap-6 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="status" checked={status === 'completed'} onChange={() => setStatus('completed')} />
              Completed
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="status" checked={status === 'in-progress'} onChange={() => setStatus('in-progress')} />
              In Progress
            </label>
          </div>
        </div>

        {/* ACTION BUTTON */}
        <button
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-2xl font-semibold hover:opacity-90 transition"
        >
          {editingTask ? 'Save Changes' : 'Create Task'}
        </button>
      </div>
    </div>
  );
};

export default TaskModal;

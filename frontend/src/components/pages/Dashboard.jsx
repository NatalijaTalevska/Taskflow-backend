// src/components/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import { Plus, CheckCircle, Flame, Circle, Home } from 'lucide-react';
import TaskModal from './TaskModal';
import TaskItem from './TaskItem';
import axios from 'axios';

const Dashboard = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem('token');
      const { data } = await axios.get('http://localhost:4000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(data.tasks || data);
    } catch (error) {
      console.error('Failed to fetch tasks', error);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleTaskCreatedOrUpdated = (task) => {
    setTasks(prev => {
      const exists = prev.find(t => t._id === task._id);
      if (exists) return prev.map(t => t._id === task._id ? task : t);
      return [task, ...prev];
    });
  };

  const handleTaskDeleted = (id) => {
    setTasks(prev => prev.filter(t => t._id !== id));
  };

  const total = tasks.length;
  const low = tasks.filter(t => t.priority === 'Low').length;
  const medium = tasks.filter(t => t.priority === 'Medium').length;
  const high = tasks.filter(t => t.priority === 'High').length;

  return (
    <div className="p-6 bg-gray-50 min-h-screen flex flex-col items-center">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6 w-full max-w-6xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Home className="text-purple-600 w-6 h-6" />
            <h1 className="text-2xl font-bold text-purple-600">All Tasks</h1>
          </div>
          <p className="text-sm font-semibold text-gray-700">Manage your tasks efficiently</p>
        </div>

        <button
          onClick={() => { setEditingTask(null); setShowModal(true); }}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
        >
          <Plus size={16} /> Add New Task
        </button>
      </div>

      {/* STATISTICS CARDS */}
      <div className="grid grid-cols-4 gap-4 mb-6 w-full max-w-6xl">
        <StatCard icon={Circle} value={total} label="Total Tasks" color="text-purple-500" />
        <StatCard icon={CheckCircle} value={low} label="Low Priority" color="text-green-500" />
        <StatCard icon={Flame} value={medium} label="Medium Priority" color="text-orange-500" />
        <StatCard icon={Flame} value={high} label="High Priority" color="text-red-500" />
      </div>

      {/* TASK LIST */}
      <div className="w-full max-w-6xl space-y-3">
        {tasks.length === 0 ? (
          <div className="border-2 border-dashed rounded-2xl p-10 text-center bg-white">
            <p className="font-medium text-gray-800 mb-1">No tasks found</p>
            <p className="text-sm text-gray-500 mb-4">Create your first task to get started</p>
            <button
              onClick={() => { setEditingTask(null); setShowModal(true); }}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
            >
              Add New Task
            </button>
          </div>
        ) : (
          tasks.map(task => (
            <TaskItem
              key={task._id}
              task={task}
              onEdit={() => { setEditingTask(task); setShowModal(true); }}
              onDelete={() => handleTaskDeleted(task._id)}
            />
          ))
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <TaskModal
          onClose={() => setShowModal(false)}
          onTaskCreated={handleTaskCreatedOrUpdated}
          editingTask={editingTask}
        />
      )}
    </div>
  );
};

const StatCard = ({ icon: Icon, value, label, color }) => (
  <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col items-center shadow-sm hover:shadow-md transition">
    <Icon className={`${color} w-8 h-8 mb-2`} />
    <p className="text-lg font-semibold">{value}</p>
    <p className="text-sm text-gray-500">{label}</p>
  </div>
);

export default Dashboard;

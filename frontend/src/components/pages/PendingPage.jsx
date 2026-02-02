// src/components/pages/PendingPage.jsx
import React, { useEffect, useState } from "react";
import TaskItem from "../TaskItem";
import TaskModal from "../TaskModal";
import axios from "axios";
import { Plus, Clock } from "lucide-react";

const PendingPage = () => {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [sortBy, setSortBy] = useState("newest");

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      const { data } = await axios.get("http://localhost:4000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const pending = (data.tasks || data).filter((t) => !t.completed);
      setTasks(pending);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleTaskCreatedOrUpdated = (task) => {
    setTasks((prev) => {
      const exists = prev.find((t) => t._id === task._id);
      if (exists) return prev.map((t) => (t._id === task._id ? task : t));
      return [task, ...prev];
    });
  };

  const handleTaskDeleted = (id) => {
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
    if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
    if (sortBy === "priority") {
      const map = { high: 3, medium: 2, low: 1 };
      return (map[b.priority?.toLowerCase()] || 0) - (map[a.priority?.toLowerCase()] || 0);
    }
    return 0;
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen flex flex-col items-center">
      <h1 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <Clock className="text-gray-500 w-5 h-5" /> Pending Tasks
      </h1>

      {/* Sort Options */}
      <div className="flex items-center gap-3 mb-4 w-full max-w-6xl">
        <span className="text-gray-500 text-sm">Sort by:</span>
        {["newest", "oldest", "priority"].map((option) => (
          <button
            key={option}
            onClick={() => setSortBy(option)}
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              sortBy === option ? "bg-purple-600 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            {option.charAt(0).toUpperCase() + option.slice(1)}
          </button>
        ))}
      </div>

      {/* Task List */}
      {sortedTasks.length === 0 ? (
        <div className="border-2 border-dashed rounded-2xl p-6 text-center bg-white w-full max-w-6xl space-y-2">
          <p className="text-sm text-gray-500">All caught up!</p>
          <p className="text-sm text-gray-500">No pending tasks - great work!</p>
          <button
            onClick={() => {
              setEditingTask(null);
              setShowModal(true);
            }}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            Create New Task
          </button>
        </div>
      ) : (
        <div className="space-y-3 w-full max-w-6xl">
          {sortedTasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onEdit={() => {
                setEditingTask(task);
                setShowModal(true);
              }}
              onDelete={() => handleTaskDeleted(task._id)}
            />
          ))}
        </div>
      )}

      {/* Modal */}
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

export default PendingPage;

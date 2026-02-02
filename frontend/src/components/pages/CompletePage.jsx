// src/components/pages/CompletePage.jsx
import React, { useEffect, useState } from "react";
import TaskItem from "../TaskItem";
import TaskModal from "../TaskModal";
import axios from "axios";

const CompletePage = () => {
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
      const completed = (data.tasks || data).filter((t) => t.completed);
      setTasks(completed);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleTaskDeleted = (id) => {
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const handleTaskUpdated = (task) => {
    setTasks((prev) => prev.map((t) => (t._id === task._id ? task : t)));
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
      <h1 className="text-xl font-semibold text-purple-600 mb-2 flex items-center justify-between w-full max-w-6xl">
        <span>✅ Completed Tasks ({tasks.length})</span>
        <div className="flex items-center gap-3">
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
      </h1>

      {/* Task List */}
      {sortedTasks.length === 0 ? (
        <div className="border-2 border-dashed rounded-2xl p-6 text-center bg-white w-full max-w-6xl">
          <p className="text-sm text-gray-500">No completed tasks yet.</p>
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
          onTaskCreated={handleTaskUpdated}
          editingTask={editingTask}
        />
      )}
    </div>
  );
};

export default CompletePage;

// src/components/TaskStatistics.jsx
import React from "react";

const TaskStatistics = ({ tasks = [] }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const rate = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="bg-white rounded-2xl shadow p-5">
      <h3 className="font-semibold text-gray-800 mb-4">📊 Task Statistics</h3>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <Stat label="Total Tasks" value={total} />
        <Stat label="Completed" value={completed} />
        <Stat label="Pending" value={pending} />
        <Stat label="Completion" value={`${rate}%`} />
      </div>
      <div className="mt-4">
        <div className="h-2 bg-gray-200 rounded-full">
          <div
            className="h-2 bg-purple-500 rounded-full transition-all"
            style={{ width: `${rate}%` }}
          />
        </div>
      </div>
    </div>
  );
};

const Stat = ({ label, value }) => (
  <div className="bg-gray-50 rounded-xl p-3 flex flex-col items-start">
    <p className="text-gray-500">{label}</p>
    <p className="text-lg font-bold text-purple-600">{value}</p>
  </div>
);

export default TaskStatistics;

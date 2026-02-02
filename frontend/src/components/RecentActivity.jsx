import React from "react";

const RecentActivity = ({ tasks = [] }) => {
  const recent = [...tasks]
    .filter(t => t.completed)
    .slice(-5)
    .reverse();

  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h3 className="font-semibold text-gray-800 mb-4">
        🕒 Recent Activity
      </h3>

      {recent.length === 0 ? (
        <p className="text-sm text-gray-500 text-center">
          No recent activity yet
        </p>
      ) : (
        <ul className="space-y-3 text-sm">
          {recent.map(task => (
            <li
              key={task._id || task.id}
              className="flex items-center gap-2 text-gray-700"
            >
              <span className="text-green-500">✔</span>
              {task.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecentActivity;

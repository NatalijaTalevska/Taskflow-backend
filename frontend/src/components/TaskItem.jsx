import React, { useState } from 'react';
import { CheckCircle, MoreVertical, Calendar, Flame, Circle, Clock } from 'lucide-react';

const TaskItem = ({ task, onEdit, onDelete }) => {
  const [openMenu, setOpenMenu] = useState(false);

  const renderPriorityIcon = () => {
    switch (task.priority?.toLowerCase()) {
      case 'low': return <CheckCircle className="text-green-500 mt-1 w-5 h-5" />;
      case 'medium': return <Flame className="text-orange-500 mt-1 w-5 h-5" />;
      case 'high': return <Flame className="text-red-500 mt-1 w-5 h-5" />;
      default: return <Circle className="text-gray-400 mt-1 w-5 h-5" />;
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const options = { month: 'short', day: '2-digit', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  return (
    <div className="relative p-4 bg-white rounded-2xl border border-gray-200 flex justify-between items-start shadow-sm hover:shadow-md transition">

      {/* Лева страна – приоритет и информации */}
      <div className="flex items-start gap-3">
        {renderPriorityIcon()}

        <div>
          <p className="text-gray-900 font-semibold text-sm">{task.title}</p>
          {task.description && (
            <p className="text-gray-500 text-xs mt-1">{task.description}</p>
          )}
          <p className="text-gray-500 text-xs mt-1">{task.completed ? 'Completed' : 'In Progress'}</p>
        </div>
      </div>

      {/* Десна страна – менито + created/due */}
      <div className="flex flex-col items-end relative">
        <button
          onClick={() => setOpenMenu(!openMenu)}
          className="p-2 rounded-lg hover:bg-gray-100 transition mb-1"
        >
          <MoreVertical size={18} />
        </button>

        {openMenu && (
          <div className="absolute right-0 top-10 bg-white border border-gray-200 rounded-xl shadow-lg w-36 z-10">
            <button
              onClick={() => { setOpenMenu(false); onEdit(); }}
              className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition"
            >
              Edit Task
            </button>
            <button
              onClick={() => { setOpenMenu(false); onDelete(); }}
              className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-50 transition"
            >
              Delete Task
            </button>
          </div>
        )}

        {/* Created и Due под трите точки */}
        <div className="flex flex-col items-end text-xs text-gray-400 mt-2 space-y-1">
          {task.createdAt && (
            <div className="flex items-center gap-1">
              <Clock size={12} />
              <span>Created {formatDate(task.createdAt)}</span>
            </div>
          )}
          {task.dueDate && (
            <div className="flex items-center gap-1">
              <Calendar size={12} />
              <span>Due {formatDate(task.dueDate)}</span>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default TaskItem;

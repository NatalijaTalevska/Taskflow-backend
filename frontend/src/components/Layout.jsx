import React, { useState, useCallback, useEffect } from "react";
import { Outlet } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import TaskStatistics from "./TaskStatistics";
import RecentActivity from "./RecentActivity";

const Layout = ({ user, onLogout, token }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    if (!token) {
      setTasks([]);
      setLoading(false);
      return;
    }
    try {
      const { data } = await axios.get("http://localhost:4000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const arr = Array.isArray(data) ? data : Array.isArray(data?.tasks) ? data.tasks : [];
      setTasks(arr);
    } catch (err) {
      console.error("Could not load tasks", err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-10 w-10 border-4 border-purple-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col">
        <Navbar user={user} onLogout={onLogout} />

        <main className="flex-1 w-full p-6 bg-gray-50">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6 max-w-7xl mx-auto min-h-[calc(100vh-4rem)]">
            
            {/* CENTER */}
            <div className="flex-1 flex flex-col">
              <Outlet context={{ tasks, refreshTasks: fetchTasks, token }} />
            </div>

            {/* RIGHT PANEL */}
            <aside className="hidden xl:block space-y-6">
              <TaskStatistics tasks={tasks} />
              <RecentActivity tasks={tasks} />
              <div className="p-4 bg-white rounded-2xl border">
                <h2 className="font-bold mb-2">Total Tasks</h2>
                <p className="text-gray-700 font-semibold text-lg">{tasks.length}</p>
              </div>
            </aside>

          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;

import { useState, useEffect } from 'react';
import {
  CheckSquare,
  Clock,
  AlertCircle,
  ListTodo,
  Plus,
  Menu,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import StatsCard from '../components/StatsCard';
import { StatusPieChart, PriorityBarChart } from '../components/TaskChart';
import TaskModal from '../components/TaskModal';
import Sidebar from '../components/Sidebar';
import { fetchTasks, createTask, updateTask } from '../services/api';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const loadTasks = async () => {
    try {
      const { data } = await fetchTasks();
      setTasks(data);
    } catch {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreate = async (formData) => {
    try {
      await createTask(formData);
      toast.success('Task created successfully');
      setModalOpen(false);
      loadTasks();
    } catch {
      toast.error('Failed to create task');
    }
  };

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'Completed').length;
  const inProgress = tasks.filter((t) => t.status === 'In Progress').length;
  const pending = tasks.filter((t) => t.status === 'Todo').length;
  const recentTasks = [...tasks].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <>
      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
              >
                <Menu size={22} />
              </button>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Dashboard
                </h1>
                <p className="text-sm text-slate-400 mt-0.5">
                  Welcome back! Here's your task overview.
                </p>
              </div>
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">New Task</span>
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
            <StatsCard
              title="Total Tasks"
              value={total}
              icon={ListTodo}
              color="brand"
            />
            <StatsCard
              title="Completed"
              value={completed}
              icon={CheckSquare}
              color="success"
            />
            <StatsCard
              title="In Progress"
              value={inProgress}
              icon={Clock}
              color="info"
            />
            <StatsCard
              title="Pending"
              value={pending}
              icon={AlertCircle}
              color="warning"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <StatusPieChart tasks={tasks} />
            <PriorityBarChart tasks={tasks} />
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Tasks */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-base font-semibold text-slate-800">Recent Tasks</h3>
                  <p className="text-sm text-slate-400">Latest added tasks</p>
                </div>
                <Link
                  to="/tasks"
                  className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
                >
                  View all <ArrowRight size={14} />
                </Link>
              </div>
              {loading ? (
                <div className="flex justify-center py-8">
                  <div className="w-8 h-8 border-3 border-brand-200 border-t-brand-600 rounded-full animate-spin" />
                </div>
              ) : recentTasks.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-sm text-slate-400">No tasks yet. Create your first task!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentTasks.map((task) => (
                    <div
                      key={task._id}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            task.status === 'Completed'
                              ? 'bg-emerald-500'
                              : task.status === 'In Progress'
                              ? 'bg-blue-500'
                              : 'bg-slate-400'
                          }`}
                        />
                        <div className="min-w-0">
                          <p className={`text-sm font-medium truncate ${
                            task.status === 'Completed' ? 'text-slate-400 line-through' : 'text-slate-700'
                          }`}>
                            {task.title}
                          </p>
                          <p className="text-xs text-slate-400">
                            {task.dueDate
                              ? format(new Date(task.dueDate), 'MMM dd, yyyy')
                              : 'No due date'}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`badge text-[11px] shrink-0 ml-2 ${
                          task.priority === 'High'
                            ? 'bg-red-50 text-red-600'
                            : task.priority === 'Medium'
                            ? 'bg-amber-50 text-amber-600'
                            : 'bg-emerald-50 text-emerald-600'
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Completion Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-base font-semibold text-slate-800 mb-1">Completion Rate</h3>
              <p className="text-sm text-slate-400 mb-6">Your productivity score</p>

              <div className="relative w-40 h-40 mx-auto mb-6">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#f1f5f9"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${completionRate * 2.64} ${264 - completionRate * 2.64}`}
                    className="transition-all duration-1000"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-slate-900">{completionRate}%</span>
                  <span className="text-xs text-slate-400">complete</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-500">Completed</span>
                  <span className="text-sm font-semibold text-slate-700">{completed}/{total}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className="gradient-brand h-2 rounded-full transition-all duration-500"
                    style={{ width: `${completionRate}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <TaskModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSave={handleCreate}
          task={null}
        />
      </div>
    </>
  );
}

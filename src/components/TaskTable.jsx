import { format } from 'date-fns';
import {
  Edit3,
  Trash2,
  Calendar,
  Flag,
  MoreHorizontal,
  ArrowUpDown,
} from 'lucide-react';
import { useState } from 'react';

const statusStyles = {
  Todo: 'bg-slate-100 text-slate-700',
  'In Progress': 'bg-blue-50 text-blue-700',
  Completed: 'bg-emerald-50 text-emerald-700',
};

const statusDots = {
  Todo: 'bg-slate-400',
  'In Progress': 'bg-blue-500',
  Completed: 'bg-emerald-500',
};

const priorityStyles = {
  High: 'bg-red-50 text-red-600 border-red-200',
  Medium: 'bg-amber-50 text-amber-600 border-amber-200',
  Low: 'bg-emerald-50 text-emerald-600 border-emerald-200',
};

const priorityDots = {
  High: 'bg-red-500',
  Medium: 'bg-amber-500',
  Low: 'bg-emerald-500',
};

export default function TaskTable({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
  loading,
}) {
  const [openMenu, setOpenMenu] = useState(null);
  const [sortField, setSortField] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    const aVal = a[sortField] || '';
    const bVal = b[sortField] || '';
    if (sortOrder === 'asc') return aVal > bVal ? 1 : -1;
    return aVal < bVal ? 1 : -1;
  });

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-brand-200 border-t-brand-600 rounded-full animate-spin" />
          <p className="text-sm text-slate-400">Loading tasks...</p>
        </div>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12">
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center">
            <Calendar className="text-slate-400" size={28} />
          </div>
          <p className="text-base font-semibold text-slate-600">No tasks found</p>
          <p className="text-sm text-slate-400">Create your first task to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              {[
                { field: 'title', label: 'Task' },
                { field: 'status', label: 'Status' },
                { field: 'priority', label: 'Priority' },
                { field: 'dueDate', label: 'Due Date' },
              ].map((col) => (
                <th
                  key={col.field}
                  className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:text-slate-700 transition-colors"
                  onClick={() => handleSort(col.field)}
                >
                  <div className="flex items-center gap-1.5">
                    {col.label}
                    <ArrowUpDown size={12} className={sortField === col.field ? 'text-brand-500' : 'text-slate-300'} />
                  </div>
                </th>
              ))}
              <th className="text-right px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {sortedTasks.map((task) => (
              <tr
                key={task._id}
                className="hover:bg-slate-50/50 transition-colors group"
              >
                <td className="px-6 py-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-800 group-hover:text-brand-600 transition-colors">
                      {task.title}
                    </p>
                    {task.description && (
                      <p className="text-xs text-slate-400 mt-0.5 truncate max-w-xs">
                        {task.description}
                      </p>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <select
                    value={task.status}
                    onChange={(e) => onStatusChange(task._id, e.target.value)}
                    className={`badge border-0 cursor-pointer ${statusStyles[task.status]} focus:outline-none focus:ring-2 focus:ring-brand-500/20`}
                  >
                    <option value="Todo">Todo</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </td>
                <td className="px-6 py-4">
                  <span className={`badge border ${priorityStyles[task.priority]}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${priorityDots[task.priority]} mr-1.5`} />
                    {task.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {task.dueDate ? (
                    <div className="flex items-center gap-1.5 text-sm text-slate-500">
                      <Calendar size={14} className="text-slate-400" />
                      {format(new Date(task.dueDate), 'MMM dd, yyyy')}
                    </div>
                  ) : (
                    <span className="text-xs text-slate-300">No date</span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onEdit(task)}
                      className="p-2 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                      title="Edit"
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      onClick={() => onDelete(task._id)}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden divide-y divide-slate-100">
        {sortedTasks.map((task) => (
          <div key={task._id} className="p-4 hover:bg-slate-50/50 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-800">{task.title}</p>
                {task.description && (
                  <p className="text-xs text-slate-400 mt-0.5 truncate">{task.description}</p>
                )}
              </div>
              <div className="relative ml-2">
                <button
                  onClick={() => setOpenMenu(openMenu === task._id ? null : task._id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 transition-colors"
                >
                  <MoreHorizontal size={16} />
                </button>
                {openMenu === task._id && (
                  <div className="absolute right-0 top-8 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 z-10 min-w-[120px] animate-scale-in">
                    <button
                      onClick={() => { onEdit(task); setOpenMenu(null); }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50"
                    >
                      <Edit3 size={14} /> Edit
                    </button>
                    <button
                      onClick={() => { onDelete(task._id); setOpenMenu(null); }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={task.status}
                onChange={(e) => onStatusChange(task._id, e.target.value)}
                className={`badge border-0 cursor-pointer text-[11px] ${statusStyles[task.status]} focus:outline-none`}
              >
                <option value="Todo">Todo</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
              <span className={`badge border text-[11px] ${priorityStyles[task.priority]}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${priorityDots[task.priority]} mr-1`} />
                {task.priority}
              </span>
              {task.dueDate && (
                <span className="flex items-center gap-1 text-[11px] text-slate-400">
                  <Calendar size={11} />
                  {format(new Date(task.dueDate), 'MMM dd')}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

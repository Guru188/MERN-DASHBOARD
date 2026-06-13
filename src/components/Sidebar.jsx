import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  CheckSquare,
  Sparkles,
  X,
} from 'lucide-react';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/tasks', label: 'Tasks', icon: CheckSquare },
];

export default function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-[280px] gradient-brand flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Close button for mobile */}
        <button
          onClick={onClose}
          className="absolute top-5 right-4 lg:hidden p-1 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Logo */}
        <div className="p-8 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
              <Sparkles className="text-white" size={22} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">TaskFlow</h1>
              <p className="text-xs text-white/60 font-medium">Manage your tasks</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 space-y-1.5">
          <p className="text-[11px] font-semibold text-white/40 uppercase tracking-wider px-4 mb-3">
            Menu
          </p>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${
                  isActive ? 'sidebar-link-active' : 'sidebar-link-inactive'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <link.icon size={20} />
                  <span>{link.label}</span>
                  {isActive && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-brand-500" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="p-4 m-4 mb-6 bg-white/10 backdrop-blur rounded-2xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <CheckSquare className="text-white" size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Stay Productive</p>
              <p className="text-[11px] text-white/60">Track your progress</p>
            </div>
          </div>
          <div className="w-full bg-white/20 rounded-full h-1.5">
            <div className="bg-white rounded-full h-1.5 w-3/4 transition-all duration-500" />
          </div>
          <p className="text-[11px] text-white/50 mt-2">Keep going! You're doing great.</p>
        </div>
      </aside>
    </>
  );
}

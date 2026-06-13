import { TrendingUp, TrendingDown } from 'lucide-react';

const gradients = {
  brand: 'from-indigo-500 to-purple-500',
  success: 'from-emerald-500 to-teal-500',
  warning: 'from-amber-500 to-orange-500',
  info: 'from-blue-500 to-cyan-500',
};

const bgColors = {
  brand: 'bg-indigo-50',
  success: 'bg-emerald-50',
  warning: 'bg-amber-50',
  info: 'bg-blue-50',
};

const textColors = {
  brand: 'text-indigo-600',
  success: 'text-emerald-600',
  warning: 'text-amber-600',
  info: 'text-blue-600',
};

export default function StatsCard({ title, value, icon: Icon, color = 'brand', trend }) {
  return (
    <div className="group relative bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden">
      {/* Background decoration */}
      <div className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${gradients[color]} rounded-full opacity-[0.07] group-hover:opacity-[0.12] transition-opacity duration-300`} />

      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-12 h-12 ${bgColors[color]} rounded-2xl flex items-center justify-center`}>
            <Icon size={22} className={textColors[color]} />
          </div>
          {trend !== undefined && (
            <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${
              trend >= 0 ? 'text-emerald-600 bg-emerald-50' : 'text-red-500 bg-red-50'
            }`}>
              {trend >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              {Math.abs(trend)}%
            </div>
          )}
        </div>
        <div>
          <p className="text-3xl font-bold text-slate-900 mb-1">{value}</p>
          <p className="text-sm text-slate-500 font-medium">{title}</p>
        </div>
      </div>
    </div>
  );
}

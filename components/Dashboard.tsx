
import React from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Target 
} from 'lucide-react';
import { Task, TaskStatus } from '../types';

interface DashboardProps {
  stats: {
    total: number;
    completed: number;
    inProgress: number;
    highPriority: number;
  };
  tasks: Task[];
}

const Dashboard: React.FC<DashboardProps> = ({ stats, tasks }) => {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Tickets" 
          value={stats.total} 
          icon={<Target className="w-6 h-6 text-indigo-600" />} 
          color="bg-indigo-50" 
        />
        <StatCard 
          title="In Progress" 
          value={stats.inProgress} 
          icon={<Clock className="w-6 h-6 text-amber-600" />} 
          color="bg-amber-50" 
        />
        <StatCard 
          title="Critical/High" 
          value={stats.highPriority} 
          icon={<AlertTriangle className="w-6 h-6 text-rose-600" />} 
          color="bg-rose-50" 
        />
        <StatCard 
          title="Completed" 
          value={stats.completed} 
          icon={<CheckCircle2 className="w-6 h-6 text-emerald-600" />} 
          color="bg-emerald-50" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Tasks */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-800">Recently Updated</h3>
          </div>
          <div className="divide-y divide-slate-100">
            {tasks.slice(0, 5).map(task => (
              <div key={task.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex flex-col">
                  <span className="font-medium text-slate-800">{task.title}</span>
                  <span className="text-xs text-slate-500">Updated {task.updatedAt.toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                    task.status === TaskStatus.COMPLETED ? 'bg-emerald-100 text-emerald-700' :
                    task.status === TaskStatus.IN_PROGRESS ? 'bg-amber-100 text-amber-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {task.status.replace('_', ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Insights */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="font-bold text-slate-800 mb-6">Daily Progress</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">Ticket Completion</span>
                <span className="font-bold text-indigo-600">{Math.round((stats.completed / stats.total) * 100 || 0)}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div 
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                  style={{ width: `${(stats.completed / stats.total) * 100 || 0}%` }}
                />
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-100">
              <h4 className="text-xs font-semibold text-slate-400 uppercase mb-4">Focus Areas</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">AWS Backend</span>
                <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">C# .NET 8</span>
                <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">SQL Optimization</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string; value: number | string; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
    <div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
    </div>
    <div className={`p-3 rounded-lg ${color}`}>
      {icon}
    </div>
  </div>
);

export default Dashboard;

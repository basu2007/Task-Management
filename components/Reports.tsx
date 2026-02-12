
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { Task, TaskStatus } from '../types';
import { FileDown, Calendar } from 'lucide-react';

interface ReportsProps {
  tasks: Task[];
}

const Reports: React.FC<ReportsProps> = ({ tasks }) => {
  const statusData = [
    // Fix: Using TaskStatus.NEW instead of non-existent TaskStatus.TODO
    { name: 'To Do', value: tasks.filter(t => t.status === TaskStatus.NEW).length },
    { name: 'In Progress', value: tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length },
    // Fix: Using TaskStatus.NEED_APPROVAL instead of non-existent TaskStatus.REVIEW
    { name: 'Review', value: tasks.filter(t => t.status === TaskStatus.NEED_APPROVAL).length },
    { name: 'Done', value: tasks.filter(t => t.status === TaskStatus.COMPLETED).length },
  ];

  const priorityData = [
    { name: 'Critical', count: tasks.filter(t => t.priority === 'CRITICAL').length },
    { name: 'High', count: tasks.filter(t => t.priority === 'HIGH').length },
    { name: 'Medium', count: tasks.filter(t => t.priority === 'MEDIUM').length },
    { name: 'Low', count: tasks.filter(t => t.priority === 'LOW').length },
  ];

  const COLORS = ['#94a3b8', '#f59e0b', '#6366f1', '#10b981'];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Productivity Reports</h3>
          <p className="text-sm text-slate-500">Overview of ticket flow and delivery metrics</p>
        </div>
        <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors">
          <FileDown className="w-4 h-4" />
          Export PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Status Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h4 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-wider">Status Distribution</h4>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Analysis */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h4 className="text-sm font-bold text-slate-800 mb-6 uppercase tracking-wider">Priority Load</h4>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Summary Stats Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <h4 className="text-sm font-bold text-slate-800">Weekly Delivery Summary</h4>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Calendar className="w-3 h-3" />
            Oct 20 - Oct 27, 2024
          </div>
        </div>
        <div className="grid grid-cols-3 divide-x divide-slate-100">
          <div className="p-8 text-center">
            <p className="text-xs font-bold text-slate-400 uppercase mb-2">Cycle Time</p>
            <p className="text-3xl font-bold text-slate-900">4.2 <span className="text-sm font-normal text-slate-400">days</span></p>
          </div>
          <div className="p-8 text-center">
            <p className="text-xs font-bold text-slate-400 uppercase mb-2">Throughput</p>
            <p className="text-3xl font-bold text-slate-900">12 <span className="text-sm font-normal text-slate-400">tickets/wk</span></p>
          </div>
          <div className="p-8 text-center">
            <p className="text-xs font-bold text-slate-400 uppercase mb-2">Blocked Tasks</p>
            <p className="text-3xl font-bold text-rose-600">3</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;


import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  BarChart3, 
  Plus, 
  Briefcase,
  Layers
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import TaskBoard from './components/TaskBoard';
import Reports from './components/Reports';
import ArchitectureView from './components/ArchitectureView';
import { Task, TaskStatus, TaskPriority } from './types';

const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Implement AWS Cognito Auth',
    description: 'Integrate AWS Cognito with the .NET 8 API for secure identity management.',
    status: TaskStatus.IN_PROGRESS,
    priority: TaskPriority.HIGH,
    createdAt: new Date(Date.now() - 86400000 * 2),
    updatedAt: new Date(),
    startedAt: new Date(Date.now() - 86400000),
    attachments: []
  },
  {
    id: '2',
    title: 'Optimize SQL Queries via LINQ',
    description: 'Refactor repository layer to use optimized LINQ queries with proper IQueryable patterns.',
    status: TaskStatus.NEW,
    priority: TaskPriority.MEDIUM,
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(),
    attachments: []
  },
  {
    id: '3',
    title: 'Setup S3 Document Uploads',
    description: 'Implement pre-signed URL generation for direct S3 uploads from the frontend.',
    status: TaskStatus.NEED_APPROVAL,
    priority: TaskPriority.CRITICAL,
    createdAt: new Date(Date.now() - 86400000 * 3),
    updatedAt: new Date(),
    startedAt: new Date(Date.now() - 86400000 * 2),
    attachments: []
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'tasks' | 'reports' | 'architecture'>('dashboard');
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      completed: tasks.filter(t => t.status === TaskStatus.COMPLETED).length,
      inProgress: tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length,
      highPriority: tasks.filter(t => t.priority === TaskPriority.HIGH || t.priority === TaskPriority.CRITICAL).length
    };
  }, [tasks]);

  const addTask = (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'attachments'>) => {
    const newTask: Task = {
      ...task,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
      attachments: []
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => {
      if (t.id !== id) return t;
      
      const updated = { ...t, ...updates, updatedAt: new Date() };
      
      // Automatic logic: if status is COMPLETED, set endedAt if not set
      if (updates.status === TaskStatus.COMPLETED && !updated.completedAt) {
        updated.completedAt = new Date();
      }
      // If status is IN_PROGRESS, set startedAt if not set
      if (updates.status === TaskStatus.IN_PROGRESS && !updated.startedAt) {
        updated.startedAt = new Date();
      }
      
      return updated;
    }));
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">
      <nav className="w-full md:w-64 bg-white border-r border-slate-200 flex flex-col sticky top-0 h-fit md:h-screen">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Briefcase className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">Task Management</h1>
          </div>

          <div className="space-y-1">
            <NavItem 
              icon={<LayoutDashboard className="w-5 h-5" />} 
              label="Dashboard" 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')} 
            />
            <NavItem 
              icon={<CheckSquare className="w-5 h-5" />} 
              label="My Tickets" 
              active={activeTab === 'tasks'} 
              onClick={() => setActiveTab('tasks')} 
            />
            <NavItem 
              icon={<BarChart3 className="w-5 h-5" />} 
              label="Reports" 
              active={activeTab === 'reports'} 
              onClick={() => setActiveTab('reports')} 
            />
            <div className="pt-4 mt-4 border-t border-slate-100">
              <p className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Solution Design</p>
              <NavItem 
                icon={<Layers className="w-5 h-5" />} 
                label="API & DB Arch" 
                active={activeTab === 'architecture'} 
                onClick={() => setActiveTab('architecture')} 
              />
            </div>
          </div>
        </div>

        <div className="mt-auto p-6 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
              JD
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Enterprise Architect</p>
              <p className="text-xs text-slate-500">.NET 8 Specialist</p>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-lg font-semibold text-slate-800 capitalize">{activeTab}</h2>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setActiveTab('tasks')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Ticket
            </button>
          </div>
        </header>

        <div className="p-8">
          {activeTab === 'dashboard' && <Dashboard stats={stats} tasks={tasks} />}
          {activeTab === 'tasks' && <TaskBoard tasks={tasks} updateTask={updateTask} addTask={addTask} />}
          {activeTab === 'reports' && <Reports tasks={tasks} />}
          {activeTab === 'architecture' && <ArchitectureView />}
        </div>
      </main>
    </div>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
      active 
        ? 'bg-indigo-50 text-indigo-700 shadow-sm' 
        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
    }`}
  >
    {icon}
    <span className="text-sm font-medium">{label}</span>
  </button>
);

export default App;
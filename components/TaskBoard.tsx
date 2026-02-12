
import React, { useState } from 'react';
import { 
  Paperclip, 
  MoreVertical, 
  Plus, 
  X,
  ChevronRight,
  ChevronDown,
  Calendar,
  Clock
} from 'lucide-react';
import { Task, TaskStatus, TaskPriority } from '../types';

interface TaskBoardProps {
  tasks: Task[];
  updateTask: (id: string, updates: Partial<Task>) => void;
  addTask: (task: any) => void;
}

const TaskBoard: React.FC<TaskBoardProps> = ({ tasks, updateTask, addTask }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [expandedTask, setExpandedTask] = useState<string | null>(null);

  const statuses = [
    { label: 'New', value: TaskStatus.NEW },
    { label: 'In Progress', value: TaskStatus.IN_PROGRESS },
    { label: 'On Hold', value: TaskStatus.HOLD },
    { label: 'Need Approval', value: TaskStatus.NEED_APPROVAL },
    { label: 'Done', value: TaskStatus.DONE },
    { label: 'Completed', value: TaskStatus.COMPLETED }
  ];

  const getStatusColor = (status: TaskStatus) => {
    switch(status) {
      case TaskStatus.NEW: return 'bg-blue-100 text-blue-700 border-blue-200';
      case TaskStatus.IN_PROGRESS: return 'bg-amber-100 text-amber-700 border-amber-200';
      case TaskStatus.HOLD: return 'bg-rose-100 text-rose-700 border-rose-200';
      case TaskStatus.NEED_APPROVAL: return 'bg-purple-100 text-purple-700 border-purple-200';
      case TaskStatus.DONE: return 'bg-teal-100 text-teal-700 border-teal-200';
      case TaskStatus.COMPLETED: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const formatDate = (date?: Date) => {
    if (!date) return 'Not set';
    return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(date));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-slate-800">My Tickets</h3>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-full shadow-lg transition-transform active:scale-95"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="grid grid-cols-12 bg-slate-50 px-6 py-3 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <div className="col-span-6 md:col-span-5">Ticket Summary</div>
          <div className="hidden md:block col-span-2 text-center">Priority</div>
          <div className="col-span-4 md:col-span-3 text-center">Current Status</div>
          <div className="col-span-2 md:col-span-2 text-right">Settings</div>
        </div>
        
        <div className="divide-y divide-slate-100">
          {tasks.map(task => (
            <div key={task.id} className="group">
              <div 
                className="grid grid-cols-12 px-6 py-4 items-center hover:bg-slate-50 transition-colors cursor-pointer" 
                onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)}
              >
                <div className="col-span-6 md:col-span-5 flex items-center gap-3">
                  {expandedTask === task.id ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                  <div className="flex flex-col">
                    <span className="font-semibold text-slate-900 line-clamp-1">{task.title}</span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Created {task.createdAt.toLocaleDateString()}
                    </span>
                  </div>
                </div>
                
                <div className="hidden md:block col-span-2 text-center">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase border ${
                    task.priority === TaskPriority.CRITICAL ? 'bg-rose-50 border-rose-200 text-rose-700' :
                    task.priority === TaskPriority.HIGH ? 'bg-orange-50 border-orange-200 text-orange-700' :
                    'bg-slate-50 border-slate-200 text-slate-600'
                  }`}>
                    {task.priority}
                  </span>
                </div>

                <div className="col-span-4 md:col-span-3 flex justify-center">
                  <span className={`text-[10px] font-bold px-3 py-1 rounded-full border shadow-sm ${getStatusColor(task.status)}`}>
                    {task.status.replace('_', ' ')}
                  </span>
                </div>

                <div className="col-span-2 md:col-span-2 text-right">
                  <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md hover:bg-white border border-transparent hover:border-slate-200 transition-all">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {expandedTask === task.id && (
                <div className="px-14 py-6 bg-slate-50/50 border-t border-slate-100 space-y-6">
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-4">
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Description</h4>
                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap bg-white p-4 rounded-lg border border-slate-200">{task.description}</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-white rounded-lg border border-slate-200">
                          <h4 className="text-[10px] font-bold text-slate-400 uppercase mb-1">Started At</h4>
                          <div className="flex items-center gap-2 text-xs text-slate-600">
                            <Calendar className="w-3 h-3" />
                            {formatDate(task.startedAt)}
                          </div>
                        </div>
                        <div className="p-3 bg-white rounded-lg border border-slate-200">
                          <h4 className="text-[10px] font-bold text-slate-400 uppercase mb-1">Ended At</h4>
                          <div className="flex items-center gap-2 text-xs text-slate-600">
                            <Calendar className="w-3 h-3" />
                            {formatDate(task.completedAt)}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Update Status</h4>
                        <select 
                          value={task.status}
                          onChange={(e) => updateTask(task.id, { status: e.target.value as TaskStatus })}
                          className="w-full text-xs font-semibold px-3 py-2 rounded-lg border border-slate-200 bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                          {statuses.map(s => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Docs</h4>
                        <div className="space-y-2">
                          {task.attachments.map(att => (
                            <div key={att.id} className="flex items-center justify-between p-2 bg-white rounded border border-slate-200">
                              <span className="text-xs font-medium text-slate-600 truncate max-w-[100px]">{att.name}</span>
                              <span className="text-[10px] text-slate-400">{att.size}</span>
                            </div>
                          ))}
                          <label className="flex items-center justify-center gap-2 w-full p-2 border-2 border-dashed border-slate-200 rounded-lg hover:border-indigo-400 hover:bg-indigo-50/50 cursor-pointer transition-all">
                            <Plus className="w-3 h-3 text-indigo-600" />
                            <span className="text-[10px] font-bold text-indigo-700">Attach</span>
                            <input type="file" className="hidden" onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                 updateTask(task.id, {
                                   attachments: [...task.attachments, {
                                     id: Math.random().toString(),
                                     name: file.name,
                                     size: (file.size / 1024).toFixed(1) + ' KB',
                                     url: '#',
                                     type: file.type
                                   }]
                                 })
                              }
                            }} />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-slate-200">
                    <div className="text-[10px] text-slate-400 italic">
                      Last edited: {task.updatedAt.toLocaleString()}
                    </div>
                    <div className="flex gap-2">
                      {task.status !== TaskStatus.COMPLETED && (
                        <button 
                          onClick={() => updateTask(task.id, { status: TaskStatus.COMPLETED })}
                          className="text-xs font-bold px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors shadow-sm"
                        >
                          Finalize Completion
                        </button>
                      )}
                      {task.status === TaskStatus.NEW && (
                        <button 
                          onClick={() => updateTask(task.id, { status: TaskStatus.IN_PROGRESS })}
                          className="text-xs font-bold px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
                        >
                          Start Working
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">Create New Ticket</h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              addTask({
                title: formData.get('title') as string,
                description: formData.get('description') as string,
                status: TaskStatus.NEW,
                priority: formData.get('priority') as TaskPriority,
              });
              setShowAddModal(false);
            }} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Title</label>
                <input name="title" required className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Enter ticket title..." />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Description</label>
                <textarea name="description" rows={3} required className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Task details..."></textarea>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Priority</label>
                <select name="priority" className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none">
                  <option value={TaskPriority.LOW}>Low</option>
                  <option value={TaskPriority.MEDIUM}>Medium</option>
                  <option value={TaskPriority.HIGH}>High</option>
                  <option value={TaskPriority.CRITICAL}>Critical</option>
                </select>
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all active:scale-95">
                  Register Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskBoard;

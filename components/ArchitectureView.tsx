
import React, { useState } from 'react';
import { 
  Cloud, 
  ShieldCheck, 
  Database, 
  Code2, 
  Network,
  Cpu,
  Workflow,
  Terminal,
  FileCode,
  Rocket,
  ShieldAlert,
  HardDrive,
  FolderTree,
  ChevronRight,
  ChevronDown,
  FileText,
  Settings,
  Lock,
  Server,
  ExternalLink,
  Copy,
  CheckCircle2
} from 'lucide-react';

interface FileNode {
  name: string;
  type: 'file' | 'folder';
  content?: string;
  children?: FileNode[];
}

const DOTNET_SOLUTION: FileNode[] = [
  {
    name: 'TaskManagement.Domain',
    type: 'folder',
    children: [
      {
        name: 'Entities',
        type: 'folder',
        children: [
          {
            name: 'TaskItem.cs',
            type: 'file',
            content: `namespace TaskManagement.Domain.Entities;

public class TaskItem
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public TaskStatus Status { get; set; } = TaskStatus.New;
    public TaskPriority Priority { get; set; } = TaskPriority.Medium;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    public List<Attachment> Attachments { get; set; } = new();
}`
          }
        ]
      },
      {
        name: 'Enums',
        type: 'folder',
        children: [
          {
            name: 'TaskStatus.cs',
            type: 'file',
            content: `namespace TaskManagement.Domain.Enums;

public enum TaskStatus
{
    New,
    InProgress,
    Hold,
    NeedApproval,
    Completed
}`
          }
        ]
      }
    ]
  },
  {
    name: 'TaskManagement.Application',
    type: 'folder',
    children: [
      {
        name: 'Interfaces',
        type: 'folder',
        children: [
          {
            name: 'ITaskRepository.cs',
            type: 'file',
            content: `using TaskManagement.Domain.Entities;

namespace TaskManagement.Application.Interfaces;

public interface ITaskRepository
{
    Task<TaskItem?> GetByIdAsync(string id);
    Task<IEnumerable<TaskItem>> GetAllAsync();
    Task AddAsync(TaskItem task);
    Task UpdateAsync(TaskItem task);
    Task DeleteAsync(string id);
}`
          }
        ]
      },
      {
        name: 'Services',
        type: 'folder',
        children: [
          {
            name: 'TaskService.cs',
            type: 'file',
            content: `using TaskManagement.Application.Interfaces;
using TaskManagement.Domain.Entities;

namespace TaskManagement.Application.Services;

public class TaskService : ITaskService
{
    private readonly ITaskRepository _repository;

    public TaskService(ITaskRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<TaskItem>> GetActiveTasksAsync()
    {
        var tasks = await _repository.GetAllAsync();
        return tasks.Where(t => t.Status != TaskStatus.Completed)
                    .OrderByDescending(t => t.Priority);
    }
}`
          }
        ]
      }
    ]
  },
  {
    name: 'TaskManagement.Infrastructure',
    type: 'folder',
    children: [
      {
        name: 'Repositories',
        type: 'folder',
        children: [
          {
            name: 'DynamoTaskRepository.cs',
            type: 'file',
            content: `using Amazon.DynamoDBv2.DataModel;
using TaskManagement.Application.Interfaces;
using TaskManagement.Domain.Entities;

namespace TaskManagement.Infrastructure.Repositories;

public class DynamoTaskRepository : ITaskRepository
{
    private readonly IDynamoDBContext _context;

    public DynamoTaskRepository(IDynamoDBContext context)
    {
        _context = context;
    }

    public async Task<TaskItem?> GetByIdAsync(string id)
    {
        return await _context.LoadAsync<TaskItem>(id);
    }

    public async Task UpdateAsync(TaskItem task)
    {
        task.UpdatedAt = DateTime.UtcNow;
        await _context.SaveAsync(task);
    }
}`
          }
        ]
      }
    ]
  },
  {
    name: 'TaskManagement.Api',
    type: 'folder',
    children: [
      {
        name: 'Controllers',
        type: 'folder',
        children: [
          {
            name: 'TasksController.cs',
            type: 'file',
            content: `using Microsoft.AspNetCore.Mvc;
using TaskManagement.Application.Interfaces;

namespace TaskManagement.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly ITaskService _taskService;

    public TasksController(ITaskService taskService)
    {
        _taskService = taskService;
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var result = await _taskService.GetActiveTasksAsync();
        return Ok(result);
    }
}`
          }
        ]
      },
      {
        name: 'Program.cs',
        type: 'file',
        content: `using TaskManagement.Application.Interfaces;
using TaskManagement.Infrastructure.Repositories;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDefaultAWSOptions(builder.Configuration.GetAWSOptions());
builder.Services.AddAWSService<IAmazonDynamoDB>();

builder.Services.AddScoped<ITaskRepository, DynamoTaskRepository>();
builder.Services.AddScoped<ITaskService, TaskService>();

builder.Services.AddControllers();

var app = builder.Build();
app.MapControllers();
app.Run();`
      }
    ]
  }
];

const ArchitectureView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'source' | 'setup' | 'deployment'>('overview');
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(DOTNET_SOLUTION[3].children![1]);

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-800 uppercase tracking-tight">System Engineering Hub</h3>
          <p className="text-sm text-slate-500">End-to-end technical blueprints and AWS deployment guide</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold border border-emerald-200 uppercase tracking-widest">
            .NET 8 Verified
          </div>
          <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-bold border border-blue-200 uppercase tracking-widest">
            AWS Native
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 bg-slate-200/50 p-1 rounded-xl w-fit">
        <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} label="Overview" icon={<Network className="w-4 h-4" />} />
        <TabButton active={activeTab === 'source'} onClick={() => setActiveTab('source')} label="API Source" icon={<FolderTree className="w-4 h-4" />} />
        <TabButton active={activeTab === 'setup'} onClick={() => setActiveTab('setup')} label="AWS Setup" icon={<Settings className="w-4 h-4" />} />
        <TabButton active={activeTab === 'deployment'} onClick={() => setActiveTab('deployment')} label="CI/CD Launch" icon={<Rocket className="w-4 h-4" />} />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 min-h-[650px] flex flex-col overflow-hidden">
        {activeTab === 'overview' && <OverviewPanel />}
        {activeTab === 'source' && (
          <div className="flex flex-1 overflow-hidden h-[650px]">
            <div className="w-72 bg-slate-50 border-r border-slate-200 flex flex-col">
              <div className="p-4 border-b border-slate-200 bg-white">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Solution Explorer</span>
              </div>
              <div className="flex-1 overflow-y-auto p-2">
                {DOTNET_SOLUTION.map((node) => (
                  <TreeNode key={node.name} node={node} level={0} onSelect={setSelectedFile} activeFile={selectedFile} />
                ))}
              </div>
            </div>
            <div className="flex-1 flex flex-col bg-slate-900 text-slate-300">
              <div className="h-10 bg-slate-800 border-b border-slate-700 flex items-center px-4 gap-2">
                {selectedFile && <><FileCode className="w-4 h-4 text-indigo-400" /><span className="text-xs font-mono">{selectedFile.name}</span></>}
              </div>
              <div className="flex-1 overflow-auto p-6 font-mono text-sm leading-relaxed">
                <pre className="text-emerald-400/90 whitespace-pre-wrap">{selectedFile?.content}</pre>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'setup' && <AwsSetupGuide />}
        {activeTab === 'deployment' && <DeploymentPipeline />}
      </div>
    </div>
  );
};

const TreeNode: React.FC<{ node: FileNode; level: number; onSelect: (node: FileNode) => void; activeFile: FileNode | null }> = ({ node, level, onSelect, activeFile }) => {
  const [isOpen, setIsOpen] = useState(true);
  const handleClick = () => node.type === 'folder' ? setIsOpen(!isOpen) : onSelect(node);
  const isActive = activeFile?.name === node.name;

  return (
    <div>
      <div 
        onClick={handleClick}
        className={`flex items-center gap-2 py-1.5 px-2 rounded-md cursor-pointer transition-colors ${isActive ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-slate-200'}`}
        style={{ paddingLeft: `${level * 12 + 8}px` }}
      >
        {node.type === 'folder' ? (isOpen ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />) : <FileText className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />}
        <span className={`text-xs font-medium truncate ${isActive ? 'font-bold' : 'text-slate-600'}`}>{node.name}</span>
      </div>
      {node.type === 'folder' && isOpen && node.children?.map(child => <TreeNode key={child.name} node={child} level={level + 1} onSelect={onSelect} activeFile={activeFile} />)}
    </div>
  );
};

const TabButton: React.FC<{ active: boolean; onClick: () => void; label: string; icon: React.ReactNode }> = ({ active, onClick, label, icon }) => (
  <button onClick={onClick} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${active ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{icon}{label}</button>
);

const OverviewPanel = () => (
  <div className="p-8 space-y-8">
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-6">
        <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-indigo-600" />Architecture Implementation</h4>
        <div className="space-y-4">
          <PrincipleItem letter="S" title="Single Responsibility" desc="Controllers handle routing, Services manage logic, Infrastructure handles AWS SDK." />
          <PrincipleItem letter="O" title="Open/Closed" desc="New status types can be added to the Domain without modifying core API logic." />
          <PrincipleItem letter="L" title="Liskov Substitution" desc="Repositories follow strict interfaces, allowing swap of DB providers." />
          <PrincipleItem letter="I" title="Interface Segregation" desc="Specific ITaskService keeps consumers from depending on unused methods." />
          <PrincipleItem letter="D" title="Dependency Inversion" desc="High-level logic depends on ITaskRepository, injected via .NET 8 DI container." />
        </div>
      </div>
      <div className="space-y-6">
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
          <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest">Deployment Targets</h4>
          <div className="space-y-3">
            <TargetCard icon={<Server className="w-4 h-4" />} title="Backend" desc="AWS App Runner (vCPU/RAM scaling)" />
            <TargetCard icon={<Database className="w-4 h-4" />} title="Database" desc="Amazon DynamoDB (Pay-per-request)" />
            <TargetCard icon={<Cloud className="w-4 h-4" />} title="Frontend" desc="AWS S3 + CloudFront (CDN/SSL)" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const PrincipleItem = ({ letter, title, desc }: { letter: string; title: string; desc: string }) => (
  <div className="flex gap-4 items-start">
    <span className="text-2xl font-black text-indigo-200 leading-none w-8 text-center">{letter}</span>
    <div>
      <h5 className="text-sm font-bold text-slate-800">{title}</h5>
      <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

const TargetCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
  <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center gap-3 shadow-sm">
    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">{icon}</div>
    <div>
      <p className="text-xs font-bold text-slate-800">{title}</p>
      <p className="text-[10px] text-slate-500">{desc}</p>
    </div>
  </div>
);

const AwsSetupGuide = () => (
  <div className="p-8 space-y-8 overflow-y-auto max-h-[650px]">
    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
      <Settings className="w-6 h-6 text-indigo-600" />
      <div>
        <h4 className="text-lg font-bold text-slate-800">AWS Infrastructure Setup</h4>
        <p className="text-xs text-slate-500">Configure your cloud environment manually or via CLI</p>
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-8">
      {/* Step 1: DynamoDB */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold">1</div>
          <h5 className="font-bold text-slate-800 text-sm">Create DynamoDB Table</h5>
        </div>
        <div className="bg-slate-900 rounded-lg p-4 font-mono text-[11px] text-slate-300">
          <p className="text-slate-500"># Use AWS CLI to create the table</p>
          <p>aws dynamodb create-table \</p>
          <p className="pl-4">--table-name Tasks \</p>
          <p className="pl-4">--attribute-definitions AttributeName=Id,AttributeType=S \</p>
          <p className="pl-4">--key-schema AttributeName=Id,KeyType=HASH \</p>
          <p className="pl-4">--billing-mode PAY_PER_REQUEST</p>
        </div>
        <p className="text-xs text-slate-500">This creates our Task partition. Ensure you also add a GSI (Global Secondary Index) on <code className="bg-slate-100 px-1 rounded text-indigo-600">Status</code> for report queries.</p>
      </div>

      {/* Step 2: IAM Permissions */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold">2</div>
          <h5 className="font-bold text-slate-800 text-sm">Configure IAM Role</h5>
        </div>
        <div className="p-4 bg-amber-50 border border-amber-100 rounded-lg space-y-2">
          <div className="flex items-center gap-2 text-amber-700 font-bold text-[10px] uppercase">
            <Lock className="w-3 h-3" /> Security Policy
          </div>
          <p className="text-xs text-amber-800">Create an IAM Policy named <code className="font-bold text-amber-900">TaskApiPolicy</code> with permissions for DynamoDB (CRUD) and S3 (PutObject/GetObject).</p>
          <div className="bg-white/50 p-2 rounded text-[10px] font-mono border border-amber-200">
            "Action": ["dynamodb:PutItem", "dynamodb:GetItem", "s3:PutObject"]
          </div>
        </div>
      </div>
    </div>

    <div className="grid md:grid-cols-2 gap-8">
      {/* Step 3: ECR Repo */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold">3</div>
          <h5 className="font-bold text-slate-800 text-sm">Container Registry (ECR)</h5>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">Go to <strong>Amazon ECR</strong> and create a repository named <code className="text-indigo-600 font-bold">task-management-api</code>. Note down the URI for the CI/CD step.</p>
        <div className="bg-slate-100 p-3 rounded text-[10px] italic text-slate-600">
          Tip: Enable "Scan on push" to automatically check your .NET dependencies for vulnerabilities.
        </div>
      </div>

      {/* Step 4: Frontend Bucket */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold">4</div>
          <h5 className="font-bold text-slate-800 text-sm">Static Hosting (S3)</h5>
        </div>
        <ul className="text-xs text-slate-600 space-y-2 list-disc pl-4">
          <li>Create S3 Bucket: <code className="text-indigo-600 font-bold">task-management-frontend</code></li>
          <li>Disable "Block all public access" (or use CloudFront OAI)</li>
          <li>Enable "Static website hosting" in properties.</li>
          <li>Set <code className="font-mono">index.html</code> as both Index and Error document.</li>
        </ul>
      </div>
    </div>
  </div>
);

const DeploymentPipeline = () => (
  <div className="p-8 space-y-8 overflow-y-auto max-h-[650px]">
    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
      <Rocket className="w-6 h-6 text-indigo-600" />
      <div>
        <h4 className="text-lg font-bold text-slate-800">Automated Deployment (CI/CD)</h4>
        <p className="text-xs text-slate-500">From Local Source to Global Availability</p>
      </div>
    </div>

    <div className="grid md:grid-cols-3 gap-6">
      <div className="col-span-2 space-y-6">
        <div className="space-y-4">
          <h5 className="font-bold text-slate-800 text-sm flex items-center gap-2">
            <FileCode className="w-4 h-4 text-slate-400" /> .NET 8 Dockerfile
          </h5>
          <div className="bg-slate-900 rounded-xl overflow-hidden shadow-lg">
            <div className="bg-slate-800 px-4 py-2 flex justify-between items-center">
              <span className="text-[10px] font-mono text-slate-400">./Dockerfile</span>
              <button className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1"><Copy className="w-3 h-3" /> Copy</button>
            </div>
            <pre className="p-4 text-[11px] font-mono text-emerald-400 leading-relaxed overflow-x-auto">
{`# Build Stage
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["TaskManagement.Api/TaskManagement.Api.csproj", "TaskManagement.Api/"]
RUN dotnet restore "TaskManagement.Api/TaskManagement.Api.csproj"
COPY . .
RUN dotnet publish "TaskManagement.Api/TaskManagement.Api.csproj" -c Release -o /app/publish

# Final Runtime Stage
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "TaskManagement.Api.dll"]`}
            </pre>
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-bold text-slate-800 text-sm flex items-center gap-2">
            <Terminal className="w-4 h-4 text-slate-400" /> Push to Production
          </h5>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase">1. Build and Tag</p>
              <code className="block bg-white p-2 border rounded text-xs text-indigo-700">docker build -t task-api .</code>
              <code className="block bg-white p-2 border rounded text-xs text-indigo-700">docker tag task-api [ECR_URI]:latest</code>
            </div>
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase">2. Sync Frontend</p>
              <code className="block bg-white p-2 border rounded text-xs text-indigo-700">npm run build</code>
              <code className="block bg-white p-2 border rounded text-xs text-indigo-700">aws s3 sync ./dist s3://task-management-frontend</code>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-indigo-900 rounded-2xl p-6 text-white space-y-6 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg"><Cpu className="w-5 h-5 text-indigo-300" /></div>
            <h5 className="font-bold">App Runner Sync</h5>
          </div>
          <p className="text-xs text-indigo-200 leading-relaxed">The easiest way to host .NET microservices on AWS is <strong>App Runner</strong>. It automatically pulls your ECR image and manages scaling.</p>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> AUTO-SCALING
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> LOAD BALANCER INCLUDED
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> VPC CONNECTIVITY
            </div>
          </div>
          <button className="w-full bg-white text-indigo-900 font-bold py-2 rounded-lg text-xs hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2">
            OPEN AWS CONSOLE <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
          <h6 className="text-xs font-bold text-slate-700">Post-Launch Checklist</h6>
          <div className="space-y-2">
            <CheckItem label="Enable CloudWatch Logs" />
            <CheckItem label="Map Custom Domain (Route53)" />
            <CheckItem label="Verify IAM Trust Relationships" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const CheckItem = ({ label }: { label: string }) => (
  <div className="flex items-center gap-2 text-[10px] text-slate-500">
    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
    {label}
  </div>
);

export default ArchitectureView;
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  BarChart2,
  Headphones,
  Settings,
  Bell,
  ChevronDown,
  ChevronRight,
  Search,
  Upload,
  Plus,
  Eye,
  MoreVertical,
  List,
  SlidersHorizontal,
  Phone,
  Users as UsersIcon,
  Mail,
} from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// Interfaces
// ─────────────────────────────────────────────────────────────────────────────

type TaskStatus   = 'New' | 'Overdue' | 'InProgress' | 'Active' | 'Pending';
type TaskType     = 'Call' | 'Meeting' | 'Mail';
type TaskPriority = 'High' | 'Medium' | 'Low';

interface KanbanTask {
  id:            string;
  taskType:      TaskType;
  leadName:      string;
  subtext:       string;
  priority:      TaskPriority;
  date:          string;
  time:          string;
  score:         number;
  assigneeCount: number;
  status:        TaskStatus;
}

interface KanbanColumn {
  id:       TaskStatus;
  label:    string;
  headerBg: string;
  dotColor: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Placeholder Data
// ─────────────────────────────────────────────────────────────────────────────

const KANBAN_COLUMNS: KanbanColumn[] = [
  { id: 'New',        label: 'New',        headerBg: '#f0f5ff', dotColor: '#074adb' },
  { id: 'Overdue',    label: 'Overdue',    headerBg: '#f7e9e9', dotColor: '#e11010' },
  { id: 'InProgress', label: 'Inprogress', headerBg: '#fcf2e3', dotColor: '#ed9f32' },
  { id: 'Active',     label: 'Active',     headerBg: '#f1fff6', dotColor: '#056e2c' },
  { id: 'Pending',    label: 'Pending',    headerBg: '#fcf4ff', dotColor: '#a610e1' },
];

const TASK_TYPE_COLORS: Record<TaskType, string> = {
  Call:    '#074adb',
  Meeting: '#2e7d32',
  Mail:    '#fb8c00',
};

const PRIORITY_COLORS: Record<TaskPriority, string> = {
  High:   '#e71111',
  Medium: '#e78311',
  Low:    '#aac2fb',
};

const KANBAN_TASKS: KanbanTask[] = [
  // New
  { id: '1',  taskType: 'Call',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'High',   date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'New'        },
  { id: '2',  taskType: 'Meeting', leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Low',    date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'New'        },
  { id: '3',  taskType: 'Mail',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Medium', date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'New'        },
  { id: '4',  taskType: 'Call',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'High',   date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'New'        },
  { id: '5',  taskType: 'Meeting', leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Low',    date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'New'        },
  // Overdue
  { id: '6',  taskType: 'Call',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'High',   date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Overdue'    },
  { id: '7',  taskType: 'Meeting', leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Low',    date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Overdue'    },
  { id: '8',  taskType: 'Mail',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Medium', date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Overdue'    },
  { id: '9',  taskType: 'Call',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'High',   date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Overdue'    },
  { id: '10', taskType: 'Meeting', leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Low',    date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Overdue'    },
  // InProgress
  { id: '11', taskType: 'Call',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'High',   date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'InProgress' },
  { id: '12', taskType: 'Meeting', leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Low',    date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'InProgress' },
  { id: '13', taskType: 'Mail',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Medium', date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'InProgress' },
  { id: '14', taskType: 'Call',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'High',   date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'InProgress' },
  { id: '15', taskType: 'Meeting', leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Low',    date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'InProgress' },
  // Active
  { id: '16', taskType: 'Call',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'High',   date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Active'     },
  { id: '17', taskType: 'Meeting', leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Low',    date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Active'     },
  { id: '18', taskType: 'Mail',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Medium', date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Active'     },
  { id: '19', taskType: 'Call',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'High',   date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Active'     },
  { id: '20', taskType: 'Meeting', leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Low',    date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Active'     },
  // Pending
  { id: '21', taskType: 'Call',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'High',   date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Pending'    },
  { id: '22', taskType: 'Meeting', leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Low',    date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Pending'    },
  { id: '23', taskType: 'Mail',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Medium', date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Pending'    },
  { id: '24', taskType: 'Call',    leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'High',   date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Pending'    },
  { id: '25', taskType: 'Meeting', leadName: 'Anil Kumar',   subtext: 'Invoice', priority: 'Low',    date: 'Today', time: '9.45 am', score: 12, assigneeCount: 2, status: 'Pending'    },
];

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function TaskTypeIcon({ type, size = 14 }: { type: TaskType; size?: number }) {
  const style = { color: '#ffffff' };
  switch (type) {
    case 'Call':    return <Phone size={size} style={style} />;
    case 'Meeting': return <UsersIcon size={size} style={style} />;
    case 'Mail':    return <Mail size={size} style={style} />;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Page Component
// ─────────────────────────────────────────────────────────────────────────────

export default function TasksKanbanPage() {
  const navigate = useNavigate();
  const [searchQuery,   setSearchQuery]   = useState('');
  const [crmExpanded,   setCrmExpanded]   = useState(true);
  const [selectedCards, setSelectedCards] = useState<string[]>([]);

  function getColumnTasks(colId: TaskStatus): KanbanTask[] {
    return KANBAN_TASKS.filter((t) => t.status === colId);
  }

  function toggleCard(id: string) {
    setSelectedCards((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white">

      {/* ═══════════════════════════════════ SIDEBAR ═══════════════════════════════════ */}
      <aside className="w-[236px] h-full flex flex-col flex-shrink-0" style={{ background: '#f8fafc' }}>

        {/* Logo */}
        <div
          className="h-[79px] flex items-center px-6 bg-white flex-shrink-0"
          style={{ borderBottom: '1px solid #e2e8f0' }}
        >
          <span className="text-[20px] font-extrabold" style={{ color: '#0a0a0a' }}>Clozr.</span>
        </div>

        {/* Nav */}
        <div className="flex flex-col flex-1 px-[14px] py-3 gap-0.5 overflow-y-auto">

          {/* Dashboard */}
          <button
            className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left hover:bg-white transition-colors"
            onClick={() => navigate('/dashboard')}
          >
            <LayoutDashboard size={20} style={{ color: '#4a5565' }} />
            <span className="text-[14px]" style={{ color: '#4a5565' }}>Dashboard</span>
          </button>

          {/* CRM — expanded, Task active */}
          <div>
            <button
              onClick={() => setCrmExpanded(!crmExpanded)}
              className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left"
              style={{ background: '#f8f8f8' }}
            >
              <Users size={20} style={{ color: '#4a5565' }} />
              <span className="text-[14px] font-medium flex-1 text-left" style={{ color: '#4a5565' }}>CRM</span>
              <ChevronDown
                size={12}
                style={{
                  color: '#4a5565',
                  transform: crmExpanded ? 'rotate(0deg)' : 'rotate(-90deg)',
                  transition: 'transform 0.2s',
                }}
              />
            </button>

            {crmExpanded && (
              <div className="flex flex-col mt-0.5 ml-2">
                {/* Leads */}
                <button
                  className="flex items-center h-[37px] pl-8 pr-4 rounded-[6px] w-full text-left hover:bg-white transition-colors"
                  onClick={() => navigate('/crm/leads')}
                >
                  <span className="text-[14px]" style={{ color: '#4a5565' }}>Leads</span>
                </button>

                {/* Task — ACTIVE */}
                <button
                  className="flex items-center h-[37px] pl-8 pr-4 rounded-[6px] w-full text-left"
                  style={{ background: '#eef2f7' }}
                  onClick={() => navigate('/crm/tasks')}
                >
                  <span className="text-[14px] font-semibold" style={{ color: '#152856' }}>Task</span>
                </button>

                {['Follow-ups', 'Quotes', 'Customers', 'Payments'].map((label) => (
                  <button
                    key={label}
                    className="flex items-center h-[37px] pl-8 pr-4 rounded-[6px] w-full text-left hover:bg-white transition-colors"
                  >
                    <span className="text-[14px]" style={{ color: '#4a5565' }}>{label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* PMO */}
          <button className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left hover:bg-white transition-colors">
            <Briefcase size={20} style={{ color: '#4a5565' }} />
            <span className="text-[14px] flex-1 text-left" style={{ color: '#4a5565' }}>PMO</span>
            <ChevronRight size={12} style={{ color: '#4a5565' }} />
          </button>

          {/* Teams */}
          <button className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left hover:bg-white transition-colors">
            <Users size={20} style={{ color: '#4a5565' }} />
            <span className="text-[14px]" style={{ color: '#4a5565' }}>Teams</span>
          </button>

          {/* Reports */}
          <button className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left hover:bg-white transition-colors">
            <BarChart2 size={20} style={{ color: '#4a5565' }} />
            <span className="text-[14px]" style={{ color: '#4a5565' }}>Reports</span>
          </button>

          <div className="flex-1" />

          {/* Tech Support */}
          <button className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left hover:bg-white transition-colors">
            <Headphones size={20} style={{ color: '#4a5565' }} />
            <span className="text-[14px]" style={{ color: '#4a5565' }}>Tech Support</span>
          </button>

          {/* Settings */}
          <button
            className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left hover:bg-white transition-colors"
            onClick={() => navigate('/settings')}
          >
            <Settings size={20} style={{ color: '#4a5565' }} />
            <span className="text-[14px]" style={{ color: '#4a5565' }}>Settings</span>
          </button>

        </div>
      </aside>

      {/* ═══════════════════════════════════ MAIN ═══════════════════════════════════ */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* TOPBAR */}
        <header
          className="h-[79px] flex items-center justify-between px-6 bg-white flex-shrink-0"
          style={{ borderBottom: '1px solid #e2e8f0' }}
        >
          {/* Breadcrumb + title */}
          <div className="flex flex-col gap-0.5">
            <span className="text-[12px]" style={{ color: '#7c7c7c' }}>CRM / Task</span>
            <span className="text-[20px] font-extrabold" style={{ color: '#0f0f0f' }}>Task</span>
          </div>

          {/* Bell + user */}
          <div className="flex items-center gap-3">
            <div
              className="relative w-[36px] h-[36px] flex items-center justify-center rounded"
              style={{ border: '1px solid #e2e8f0' }}
            >
              <Bell size={20} style={{ color: '#4a5565' }} />
              <div
                className="absolute top-1 right-1 w-2 h-2 rounded-full"
                style={{ background: '#c60303' }}
              />
            </div>
            <div
              className="w-[36px] h-[36px] rounded flex items-center justify-center flex-shrink-0"
              style={{ background: '#ebf1ff' }}
            >
              <span className="text-[12px] font-semibold" style={{ color: '#00113b' }}>AM</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold leading-tight" style={{ color: '#0f0f0f' }}>Alexa Mathew</span>
              <span className="text-[12px]" style={{ color: '#7c7c7c' }}>Sales Executive</span>
            </div>
            <div
              className="w-[22px] h-[22px] rounded flex items-center justify-center"
              style={{ background: '#ebf0f4' }}
            >
              <ChevronDown size={14} style={{ color: '#4a5565' }} />
            </div>
          </div>
        </header>

        {/* CONTENT AREA */}
        <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#f8fafc' }}>

          {/* TOOLBAR */}
          <div className="flex-shrink-0 px-6 pt-4 pb-3 flex flex-col gap-3">

            {/* Row 1: Search + filter | Import + Add Task */}
            <div className="flex items-center justify-between">

              {/* Search + filter */}
              <div className="flex items-center gap-2">
                <div
                  className="flex items-center gap-2 h-[44px] px-4 rounded-[8px] bg-white"
                  style={{ border: '1px solid #e2e8f0', width: '330px' }}
                >
                  <Search size={16} style={{ color: '#d9d9d9' }} />
                  <input
                    type="text"
                    placeholder="Search Tasks.."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 text-[14px] bg-transparent outline-none"
                    style={{ color: '#0f0f0f' }}
                  />
                </div>
                <button
                  className="w-[40px] h-[44px] flex items-center justify-center rounded-[8px] bg-white"
                  style={{ border: '1px solid #e2e8f0' }}
                >
                  <SlidersHorizontal size={16} style={{ color: '#4a5565' }} />
                </button>
              </div>

              {/* Import + Add Task */}
              <div className="flex items-center gap-3">
                <button
                  className="flex items-center gap-2 h-[44px] px-4 rounded-[4px] text-[14px] font-semibold"
                  style={{ background: '#f3f4f6', color: '#364153' }}
                >
                  <Upload size={16} style={{ color: '#364153' }} />
                  Import Tasks
                </button>
                <button
                  className="flex items-center gap-2 h-[44px] px-4 rounded-[4px] text-[14px] font-semibold"
                  style={{ background: '#00113b', color: '#ffffff' }}
                >
                  <Plus size={16} style={{ color: '#ffffff' }} />
                  Add Task
                </button>
              </div>
            </div>

            {/* Row 2: View switcher bar */}
            <div
              className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px] bg-white"
              style={{ border: '1px solid #e2e8f0' }}
            >
              {/* Left: Select-all checkbox */}
              <div
                className="w-[24px] h-[24px] flex items-center justify-center rounded-[3px]"
                style={{ background: '#ebf0f4' }}
              >
                <SlidersHorizontal size={13} style={{ color: '#4a5565' }} />
              </div>

              {/* Right: Kanban view selector — chevron to switch to list */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <div
                  className="flex items-center gap-2 h-[37px] px-[10px] rounded bg-white"
                  style={{ border: '1px solid #e2e8f0' }}
                >
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-[24px] h-[24px] flex items-center justify-center rounded-[3px]"
                      style={{ background: '#ebf0f4' }}
                    >
                      <List size={13} style={{ color: '#4a5565' }} />
                    </div>
                    <span className="text-[14px] font-medium" style={{ color: '#000000' }}>Kanban view</span>
                  </div>
                  <button
                    className="w-[26px] h-[27px] flex items-center justify-center rounded"
                    style={{ background: '#ebf0f4' }}
                    onClick={() => navigate('/crm/tasks')}
                  >
                    <ChevronDown size={13} style={{ color: '#4a5565' }} />
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* ═══════════════════════════════════ KANBAN BOARD ═══════════════════════════════════ */}
          <div className="flex-1 overflow-x-auto overflow-y-hidden px-6 pb-6">
            <div className="flex gap-4 h-full" style={{ minWidth: 'max-content' }}>

              {KANBAN_COLUMNS.map((col) => {
                const tasks = getColumnTasks(col.id);

                return (
                  <div
                    key={col.id}
                    className="flex flex-col rounded-[12px] flex-shrink-0"
                    style={{
                      width: '330px',
                      background: col.headerBg,
                      overflow: 'hidden',
                    }}
                  >
                    {/* Column header */}
                    <div className="flex items-center gap-2 px-4 py-3 flex-shrink-0">
                      <span
                        className="w-[10px] h-[10px] rounded-full flex-shrink-0"
                        style={{ background: col.dotColor }}
                      />
                      <span className="text-[16px] font-semibold flex-1" style={{ color: '#000000' }}>
                        {col.label}
                      </span>
                    </div>

                    {/* Cards */}
                    <div
                      className="flex-1 overflow-y-auto px-3 pb-3 flex flex-col gap-3"
                      style={{ scrollbarWidth: 'thin' }}
                    >
                      {tasks.map((task) => {
                        const isSelected  = selectedCards.includes(task.id);
                        const typeBg      = TASK_TYPE_COLORS[task.taskType];
                        const priorityDot = PRIORITY_COLORS[task.priority];

                        return (
                          <div
                            key={task.id}
                            className="rounded-[12px] bg-white cursor-pointer"
                            style={{
                              padding: '16px',
                              boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                              border: isSelected ? '1px solid #074adb' : '1px solid transparent',
                            }}
                          >
                            {/* Card top row */}
                            <div className="flex items-start gap-2 mb-3">

                              {/* Checkbox */}
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleCard(task.id)}
                                onClick={(e) => e.stopPropagation()}
                                className="w-4 h-4 rounded-[2px] mt-0.5 flex-shrink-0 cursor-pointer"
                              />

                              {/* Task type avatar */}
                              <div
                                className="w-[29px] h-[30px] rounded-[4px] flex flex-col items-center justify-center flex-shrink-0"
                                style={{ background: typeBg }}
                              >
                                <TaskTypeIcon type={task.taskType} size={14} />
                                <span
                                  className="font-bold leading-none mt-0.5"
                                  style={{ fontSize: '9px', color: '#ffffff' }}
                                >
                                  {task.score}
                                </span>
                              </div>

                              {/* Title + subtext + date/time */}
                              <div className="flex-1 min-w-0">
                                <p
                                  className="font-bold leading-tight truncate"
                                  style={{ fontSize: '14px', color: '#202124' }}
                                >
                                  {task.taskType} - {task.leadName}
                                </p>
                                <p
                                  className="truncate mt-0.5"
                                  style={{ fontSize: '14px', color: '#201f1f' }}
                                >
                                  {task.subtext}
                                </p>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span style={{ fontSize: '12px', color: '#535151' }}>
                                    {task.date}
                                  </span>
                                  <span
                                    className="font-medium"
                                    style={{ fontSize: '12px', color: '#535151' }}
                                  >
                                    {task.time}
                                  </span>
                                </div>
                              </div>

                              {/* Priority */}
                              <div className="flex flex-col items-end gap-1 flex-shrink-0 mt-0.5">
                                <span style={{ fontSize: '12px', color: '#000000', fontWeight: 300 }}>
                                  {task.priority}
                                </span>
                                <div
                                  className="w-[10px] h-[10px] rounded-full"
                                  style={{ background: priorityDot }}
                                />
                              </div>
                            </div>

                            {/* Divider */}
                            <div style={{ borderTop: '1px solid #f0f0f0', marginBottom: '10px' }} />

                            {/* Card bottom row */}
                            <div className="flex items-center justify-between">

                              {/* Stacked assignee avatars */}
                              <div className="flex items-center gap-1.5">
                                <div className="flex items-center">
                                  <div
                                    className="w-[23px] h-[23px] rounded-full flex items-center justify-center"
                                    style={{
                                      background: '#074adb',
                                      border: '2px solid #ffffff',
                                      fontSize: '9px',
                                      fontWeight: 700,
                                      color: '#ffffff',
                                    }}
                                  >
                                    S
                                  </div>
                                  <div
                                    className="w-[23px] h-[23px] rounded-full flex items-center justify-center"
                                    style={{
                                      background: '#2e7d32',
                                      border: '2px solid #ffffff',
                                      marginLeft: '-8px',
                                      fontSize: '9px',
                                      fontWeight: 700,
                                      color: '#ffffff',
                                    }}
                                  >
                                    R
                                  </div>
                                </div>
                                <span style={{ fontSize: '12px', color: '#424141' }}>
                                  +{task.assigneeCount} more
                                </span>
                              </div>

                              {/* Action buttons */}
                              <div className="flex items-center gap-1">
                                <button
                                  className="w-[32px] h-[32px] flex items-center justify-center rounded-[4px]"
                                  style={{ background: '#f9fafb' }}
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <Eye size={14} style={{ color: '#4a5565' }} />
                                </button>
                                <button
                                  className="w-[32px] h-[32px] flex items-center justify-center rounded-[4px]"
                                  style={{ background: '#f9fafb' }}
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <MoreVertical size={14} style={{ color: '#4a5565' }} />
                                </button>
                              </div>

                            </div>
                          </div>
                        );
                      })}
                    </div>

                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

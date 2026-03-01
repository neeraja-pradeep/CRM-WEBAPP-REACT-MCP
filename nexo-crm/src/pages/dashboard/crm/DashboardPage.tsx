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
  ChevronRight,
  ChevronDown,
  Info,
  Plus,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// Interfaces
// ─────────────────────────────────────────────────────────────────────────────

interface PipelineStage {
  label: string;
  value: number;   // mapped from Figma pixel heights (out of 60 max)
  color: string;
}

interface WonLead {
  id: string;
  company: string;
  contact: string;
  value: string;
  daysInWon: number;
}

interface Task {
  id: string;
  title: string;
  assignee: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  category: 'CRM' | 'PM' | 'PAYMENTS';
}

interface MoneyFlowPoint {
  month: string;
  value: number;
}

interface WeeklyData {
  week: string;
  crm: number;
  pm: number;
  payment: number;
}

interface AnalyticsMetric {
  id: string;
  title: string;
  value: string;
  unit: string;
  change: string;
  changeColor: string;
}

type TimeFilter     = 'W' | 'M' | 'Y';
type TaskTab        = 'ALL' | 'CRM' | 'PM' | 'PAYMENTS';
type AnalyticsTab   = 'ALL' | 'CRM' | 'PM';

// ─────────────────────────────────────────────────────────────────────────────
// Placeholder Data
// ─────────────────────────────────────────────────────────────────────────────

// Y-axis max = 60. Values derived from Figma bar pixel heights (160px canvas).
const PIPELINE_STAGES: PipelineStage[] = [
  { label: 'New',         value: 14, color: '#3b82f6' },
  { label: 'Negotiation', value: 41, color: '#f59e0b' },
  { label: 'Quoted',      value: 38, color: '#00113b' },
  { label: 'Won',         value: 30, color: '#16a34a' },
  { label: 'Lost',        value: 52, color: '#dc2626' },
];

const PIPELINE_Y_AXIS = [60, 45, 30, 15, 0];

const WON_LEADS: WonLead[] = [
  { id: '1', company: 'Acme Corp',        contact: 'John Smith',    value: '₹2.5L', daysInWon: 3 },
  { id: '2', company: 'TechStart Inc',    contact: 'Sarah Johnson', value: '₹1.8L', daysInWon: 5 },
  { id: '3', company: 'Global Solutions', contact: 'Mike Chen',     value: '₹3.2L', daysInWon: 2 },
  { id: '4', company: 'Innovation Labs',  contact: 'Emma Wilson',   value: '₹1.3L', daysInWon: 7 },
];

const TASKS: Task[] = [
  { id: '1', title: 'Follow up with Acme Corp for contract signing',  assignee: 'John D.',      dueDate: '2026-02-12', priority: 'High',   category: 'CRM' },
  { id: '2', title: 'Complete design mockups for TechStart project',  assignee: 'Sarah M.',     dueDate: '2026-02-11', priority: 'Medium', category: 'PM' },
  { id: '3', title: 'Process milestone payment for Global Solutions', assignee: 'Finance Team', dueDate: '2026-02-10', priority: 'High',   category: 'PAYMENTS' },
  { id: '4', title: 'Code review for Innovation Labs API integration', assignee: 'Mike R.',      dueDate: '2026-02-15', priority: 'Low',    category: 'PM' },
  { id: '5', title: 'Send proposal to Enterprise Solutions Ltd',      assignee: 'Emma K.',      dueDate: '2026-02-13', priority: 'Medium', category: 'CRM' },
  { id: '6', title: 'Reconcile Q1 payments in ledger',               assignee: 'Finance Team', dueDate: '2026-02-11', priority: 'High',   category: 'PAYMENTS' },
];

// Y-axis max = 80. Line chart values.
const MONEY_FLOW: MoneyFlowPoint[] = [
  { month: 'Jan', value: 35 },
  { month: 'Feb', value: 55 },
  { month: 'Mar', value: 25 },
  { month: 'Apr', value: 70 },
  { month: 'May', value: 50 },
  { month: 'Jun', value: 72 },
];

const MONEY_Y_AXIS = [80, 60, 40, 20, 0];

const WEEKLY_DATA: WeeklyData[] = [
  { week: 'Week 1', crm: 40, pm: 30, payment: 20 },
  { week: 'Week 2', crm: 55, pm: 45, payment: 35 },
  { week: 'Week 3', crm: 70, pm: 60, payment: 50 },
  { week: 'Week 4', crm: 65, pm: 50, payment: 45 },
];

const ANALYTICS_METRICS: AnalyticsMetric[] = [
  { id: '1', title: 'Lead Velocity',       value: '18.5', unit: 'days to close',  change: '-2.3 days vs last month',         changeColor: '#00a63e' },
  { id: '2', title: 'Negotiation Delta',   value: '₹1.3', unit: 'L avg discount', change: 'Initial: ₹2.5L → Final: ₹1.3L',  changeColor: '#4a5565' },
  { id: '3', title: 'Task Completion Rate',value: '87.2', unit: '% efficiency',   change: '+5.8% vs last month',             changeColor: '#00a63e' },
];

// ─────────────────────────────────────────────────────────────────────────────
// SVG Chart Helpers
// ─────────────────────────────────────────────────────────────────────────────

function svgPoints(data: number[], w: number, h: number, maxY: number): string {
  return data
    .map((v, i) => `${((i / (data.length - 1)) * w).toFixed(1)},${(h - (v / maxY) * h).toFixed(1)}`)
    .join(' ');
}

function svgArea(data: number[], w: number, h: number, maxY: number): string {
  const pts = data.map((v, i) =>
    `${((i / (data.length - 1)) * w).toFixed(1)},${(h - (v / maxY) * h).toFixed(1)}`
  );
  return `M 0,${h} L ${pts.join(' L ')} L ${w},${h} Z`;
}

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────

function WMYToggle({ value, onChange }: { value: TimeFilter; onChange: (v: TimeFilter) => void }) {
  return (
    <div className="flex items-center rounded-[10px] p-1" style={{ background: '#f3f4f6' }}>
      {(['W', 'M', 'Y'] as TimeFilter[]).map((t) => (
        <button
          key={t}
          onClick={() => onChange(t)}
          className="w-[46px] h-[36px] rounded-lg text-[14px] font-semibold transition-colors"
          style={{ background: value === t ? '#00113b' : 'transparent', color: value === t ? '#fff' : '#4a5565' }}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

function PriorityBadge({ priority }: { priority: Task['priority'] }) {
  const map: Record<Task['priority'], { bg: string; color: string }> = {
    High:   { bg: '#ffe2e2', color: '#c10007' },
    Medium: { bg: '#fef9c2', color: '#a65f00' },
    Low:    { bg: '#e5e7eb', color: '#4a5565' },
  };
  const s = map[priority];
  return (
    <span
      className="shrink-0 text-[12px] font-bold px-2 py-0.5 rounded"
      style={{ background: s.bg, color: s.color }}
    >
      {priority}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const navigate = useNavigate();
  const [teamsEnabled,      setTeamsEnabled]      = useState(false);
  const [pipelineFilter,    setPipelineFilter]    = useState<TimeFilter>('W');
  const [moneyFilter,       setMoneyFilter]       = useState<TimeFilter>('W');
  const [tasksTab,          setTasksTab]          = useState<TaskTab>('ALL');
  const [analyticsCategory, setAnalyticsCategory] = useState<AnalyticsTab>('ALL');
  const [analyticsFilter,   setAnalyticsFilter]   = useState<TimeFilter>('W');

  const filteredTasks = tasksTab === 'ALL' ? TASKS : TASKS.filter((t) => t.category === tasksTab);

  const mfValues  = MONEY_FLOW.map((p) => p.value);
  const crmValues = WEEKLY_DATA.map((d) => d.crm);
  const pmValues  = WEEKLY_DATA.map((d) => d.pm);
  const payValues = WEEKLY_DATA.map((d) => d.payment);

  return (
    <div className="flex h-screen bg-white overflow-hidden">

      {/* ═══════════════════════════════════ SIDEBAR ═══════════════════════════════════ */}
      <aside className="w-[236px] h-full flex flex-col flex-shrink-0" style={{ background: '#f8fafc' }}>

        {/* Logo */}
        <div className="h-[79px] flex items-center px-6 bg-white flex-shrink-0">
          <span className="text-[20px] font-extrabold" style={{ color: '#0a0a0a' }}>Clozr.</span>
        </div>

        {/* Nav */}
        <div className="flex flex-col flex-1 px-[14px] py-4 gap-1 overflow-y-auto">

          {/* Dashboard — active */}
          <button
            className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left"
            style={{ background: '#eef2f7' }}
          >
            <LayoutDashboard size={20} style={{ color: '#152856' }} />
            <span className="text-[14px] font-semibold" style={{ color: '#152856' }}>Dashboard</span>
          </button>

          {/* CRM */}
          <button
            className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left"
            onClick={() => navigate('/crm/leads')}
          >
            <Users size={20} style={{ color: '#4a5565' }} />
            <span className="text-[14px] flex-1 text-left" style={{ color: '#4a5565' }}>CRM</span>
            <ChevronRight size={12} style={{ color: '#4a5565' }} />
          </button>

          {/* PMO */}
          <button className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left">
            <Briefcase size={20} style={{ color: '#4a5565' }} />
            <span className="text-[14px] flex-1 text-left" style={{ color: '#4a5565' }}>PMO</span>
            <ChevronRight size={12} style={{ color: '#4a5565' }} />
          </button>

          {/* Teams */}
          <button className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left">
            <Users size={20} style={{ color: '#4a5565' }} />
            <span className="text-[14px]" style={{ color: '#4a5565' }}>Teams</span>
          </button>

          {/* Reports */}
          <button className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left">
            <BarChart2 size={20} style={{ color: '#4a5565' }} />
            <span className="text-[14px]" style={{ color: '#4a5565' }}>Reports</span>
          </button>

          <div className="flex-1" />

          {/* Tech Support */}
          <button className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left">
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
          {/* Breadcrumb + Title */}
          <div className="flex flex-col gap-0.5">
            <span className="text-[12px]" style={{ color: '#7c7c7c' }}>CRM / Dashboard</span>
            <span className="text-[20px] font-extrabold" style={{ color: '#0f0f0f' }}>Dashboard</span>
          </div>

          {/* Right icons + user */}
          <div className="flex items-center gap-3">
            {/* Notification bell */}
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

            {/* Avatar */}
            <div
              className="w-[36px] h-[36px] rounded flex items-center justify-center flex-shrink-0"
              style={{ background: '#ebf1ff' }}
            >
              <span className="text-[12px] font-semibold" style={{ color: '#00113b' }}>AM</span>
            </div>

            {/* Name + role */}
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold leading-tight" style={{ color: '#0f0f0f' }}>Alexa Mathew</span>
              <span className="text-[12px]" style={{ color: '#7c7c7c' }}>Sales Executive</span>
            </div>

            {/* Chevron */}
            <div
              className="w-[22px] h-[22px] rounded flex items-center justify-center"
              style={{ background: '#ebf0f4' }}
            >
              <ChevronDown size={14} style={{ color: '#4a5565' }} />
            </div>
          </div>
        </header>

        {/* SCROLLABLE CONTENT */}
        <main className="flex-1 overflow-y-auto p-6" style={{ background: '#f8fafc' }}>
          <div className="flex flex-col gap-6">

            {/* ── Action bar: Teams toggle + Quick Action (left-aligned) ── */}
            <div className="flex items-center gap-3">

              {/* Teams pill */}
              <div
                className="flex items-center gap-2 h-[32px] px-3 rounded"
                style={{ background: '#eef6ff', borderRadius: 4 }}
              >
                <span className="text-[14px] font-medium" style={{ color: '#202124' }}>Teams</span>
                <button
                  onClick={() => setTeamsEnabled(!teamsEnabled)}
                  aria-label="Toggle Teams"
                  className="relative flex-shrink-0"
                  style={{
                    width: 26, height: 13,
                    borderRadius: 42,
                    background: teamsEnabled ? '#00113b' : '#eeecec',
                    transition: 'background 0.2s',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: 1,
                      left: teamsEnabled ? 14 : 1,
                      width: 11, height: 11,
                      borderRadius: '50%',
                      background: teamsEnabled ? '#fff' : '#acacac',
                      transition: 'left 0.2s',
                    }}
                  />
                </button>
              </div>

              {/* Quick Action button */}
              <button
                className="flex items-center gap-2 h-[44px] px-4 text-[14px] font-semibold"
                style={{ background: '#00113b', color: '#fff', borderRadius: 4 }}
              >
                <Plus size={16} />
                Quick Action
              </button>
            </div>

            {/* ── Row 1: Pipeline Snapshot + Money Flow ── */}
            <div className="grid grid-cols-2 gap-6">

              {/* Pipeline Snapshot */}
              <div
                className="flex flex-col gap-4 rounded-[12px] p-6 bg-white"
                style={{ boxShadow: '0 1px 2px rgba(15,23,42,0.08)' }}
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-[14px] font-semibold" style={{ color: '#6a7282' }}>Pipeline snapshot</span>
                    <div className="flex items-end gap-2">
                      <span className="text-[30px] font-bold leading-none" style={{ color: '#101828' }}>34</span>
                      <span className="text-[16px] mb-0.5" style={{ color: '#6a7282' }}>Leads won</span>
                      <span className="text-[14px] font-semibold mb-0.5" style={{ color: '#00a63e' }}>+12.8%</span>
                    </div>
                  </div>
                  <WMYToggle value={pipelineFilter} onChange={setPipelineFilter} />
                </div>

                {/* Vertical bar chart — X: stage labels, Y: 0–60 */}
                <div className="flex gap-2 items-end">
                  {/* Y-axis */}
                  <div className="flex flex-col justify-between h-[160px] items-end pr-1">
                    {PIPELINE_Y_AXIS.map((v) => (
                      <span key={v} className="text-[12px] leading-none" style={{ color: '#999999' }}>{v}</span>
                    ))}
                  </div>

                  {/* Bars + X-axis */}
                  <div className="flex flex-col flex-1 gap-0">
                    <div className="flex items-end justify-around gap-2 h-[160px]">
                      {PIPELINE_STAGES.map((s) => (
                        <div
                          key={s.label}
                          className="flex-1 rounded-t-sm"
                          style={{ height: `${(s.value / 60) * 160}px`, background: s.color }}
                        />
                      ))}
                    </div>
                    <div className="w-full h-px mt-1" style={{ background: '#e2e8f0' }} />
                    <div className="flex justify-around gap-2 mt-1">
                      {PIPELINE_STAGES.map((s) => (
                        <span key={s.label} className="flex-1 text-center text-[11px]" style={{ color: '#3f3f3f' }}>
                          {s.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Money Flow — line chart */}
              <div
                className="flex flex-col gap-4 rounded-[12px] p-6 bg-white"
                style={{ boxShadow: '0 1px 2px rgba(15,23,42,0.08)' }}
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-[14px] font-semibold" style={{ color: '#6a7282' }}>Money flow</span>
                    <div className="flex items-end gap-1">
                      <span className="text-[30px] font-bold leading-none" style={{ color: '#101828' }}>₹67</span>
                      <span className="text-[18px] mb-0.5" style={{ color: '#6a7282' }}>Cr</span>
                      <span className="text-[14px] font-semibold mb-0.5 ml-1" style={{ color: '#00a63e' }}>+15.2%</span>
                    </div>
                  </div>
                  <WMYToggle value={moneyFilter} onChange={setMoneyFilter} />
                </div>

                {/* Line chart */}
                <div className="flex gap-2 items-end">
                  {/* Y-axis */}
                  <div className="flex flex-col justify-between h-[160px] items-end pr-1">
                    {MONEY_Y_AXIS.map((v) => (
                      <span key={v} className="text-[12px] leading-none" style={{ color: '#999999' }}>{v}</span>
                    ))}
                  </div>

                  {/* SVG + X-axis */}
                  <div className="flex flex-col flex-1">
                    <div className="relative" style={{ height: 160 }}>
                      {/* Grid lines */}
                      {[0, 1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="absolute w-full"
                          style={{ height: 1, background: '#e2e8f0', top: `${(i / 4) * 100}%` }}
                        />
                      ))}
                      <svg
                        width="100%" height="160"
                        viewBox="0 0 420 160"
                        preserveAspectRatio="none"
                        style={{ position: 'absolute', top: 0, left: 0 }}
                      >
                        <defs>
                          <linearGradient id="mfg" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#00113b" stopOpacity="0.18" />
                            <stop offset="100%" stopColor="#00113b" stopOpacity="0.01" />
                          </linearGradient>
                        </defs>
                        <path d={svgArea(mfValues, 420, 160, 80)} fill="url(#mfg)" />
                        <polyline
                          points={svgPoints(mfValues, 420, 160, 80)}
                          fill="none" stroke="#00113b" strokeWidth="2.5"
                          strokeLinejoin="round" strokeLinecap="round"
                        />
                        {mfValues.map((v, i) => (
                          <circle
                            key={i}
                            cx={(i / (mfValues.length - 1)) * 420}
                            cy={160 - (v / 80) * 160}
                            r="4" fill="#00113b"
                          />
                        ))}
                      </svg>
                    </div>
                    <div className="w-full h-px mt-1" style={{ background: '#e2e8f0' }} />
                    <div className="flex justify-between mt-1">
                      {MONEY_FLOW.map((p) => (
                        <span key={p.month} className="text-[12px]" style={{ color: '#999999' }}>{p.month}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Row 2: Pending Conversions + Unified Tasks ── */}
            <div className="grid grid-cols-2 gap-6">

              {/* Pending Conversions */}
              <div
                className="flex flex-col gap-4 rounded-[12px] p-6 bg-white"
                style={{ boxShadow: '0 1px 2px rgba(15,23,42,0.08)' }}
              >
                {/* Header */}
                <div className="flex items-center gap-3">
                  <span className="text-[16px] font-bold" style={{ color: '#101828' }}>Pending Conversions</span>
                  <span
                    className="text-[12px] font-bold px-[10px] py-0.5 rounded"
                    style={{ background: '#dcfce7', color: '#16a34a' }}
                  >
                    4 Won Leads
                  </span>
                </div>

                {/* Lead cards */}
                <div className="flex flex-col gap-3">
                  {WON_LEADS.map((lead) => (
                    <div
                      key={lead.id}
                      className="flex flex-col gap-3 rounded-[10px] p-4"
                      style={{ background: '#f8f9fa' }}
                    >
                      {/* Company + contact (left) / value + days (right) */}
                      <div className="flex items-start justify-between">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-[16px] font-semibold" style={{ color: '#101828' }}>{lead.company}</span>
                          <span className="text-[12px]" style={{ color: '#6a7282' }}>{lead.contact}</span>
                        </div>
                        <div className="flex flex-col items-end gap-0.5">
                          <span className="text-[16px] font-bold" style={{ color: '#101828' }}>{lead.value}</span>
                          <span className="text-[12px]" style={{ color: '#6a7282' }}>{lead.daysInWon}d in Won</span>
                        </div>
                      </div>

                      {/* Full-width bottom button */}
                      <button
                        className="w-full h-[36px] rounded-[10px] text-[14px] font-semibold"
                        style={{ background: '#e7eaf0', color: '#121212' }}
                      >
                        Convert to Project
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Unified Tasks */}
              <div
                className="flex flex-col rounded-[12px] bg-white overflow-hidden"
                style={{ boxShadow: '0 1px 2px rgba(15,23,42,0.08)' }}
              >
                {/* Header */}
                <div className="flex items-center gap-3 px-6 pt-6 pb-3">
                  <span className="text-[16px] font-bold" style={{ color: '#101828' }}>Unified Tasks</span>
                  <span
                    className="text-[12px] font-bold px-[10px] py-0.5 rounded"
                    style={{ background: '#ffedd4', color: '#ca3500' }}
                  >
                    6 Tasks
                  </span>
                </div>

                {/* Tab bar */}
                <div className="px-6 pb-3">
                  <div className="flex w-full rounded-[10px] p-1" style={{ background: '#e7eaf0' }}>
                    {(['ALL', 'CRM', 'PM', 'PAYMENTS'] as TaskTab[]).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setTasksTab(tab)}
                        className="flex-1 h-[32px] rounded-lg text-[12px] font-semibold transition-colors"
                        style={{
                          background: tasksTab === tab ? '#ffffff' : 'transparent',
                          color:      tasksTab === tab ? '#121212' : '#4a5565',
                        }}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Task list */}
                <div className="flex flex-col gap-2 px-6 pb-6 overflow-y-auto" style={{ maxHeight: 440 }}>
                  {filteredTasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-start gap-3 rounded-[10px] p-4"
                      style={{ background: '#f8f9fa' }}
                    >
                      {/* Checkbox placeholder */}
                      <div
                        className="w-[13px] h-[13px] mt-0.5 rounded-sm border flex-shrink-0"
                        style={{ borderColor: '#cbd5e1' }}
                      />
                      {/* Title + assignee/date */}
                      <div className="flex flex-col gap-1 flex-1 min-w-0">
                        <span className="text-[14px] leading-snug" style={{ color: '#101828' }}>{task.title}</span>
                        <div className="flex items-center gap-1.5 text-[12px]" style={{ color: '#6a7282' }}>
                          <span>{task.assignee}</span>
                          <span>•</span>
                          <span>{task.dueDate}</span>
                        </div>
                      </div>
                      <PriorityBadge priority={task.priority} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Reporting & Analytics ── */}
            <div
              className="flex flex-col gap-5 rounded-[12px] p-6 bg-white"
              style={{ boxShadow: '0 1px 2px rgba(15,23,42,0.08)' }}
            >
              {/* Title row */}
              <div className="flex items-center gap-4">
                <span className="text-[20px] font-semibold" style={{ color: '#0a0a0a' }}>Reporting & Analytics</span>
                <button className="flex items-center gap-1 text-[12px] font-medium" style={{ color: '#074adb' }}>
                  View Full Report
                  <ArrowRight size={14} />
                </button>
              </div>

              {/* Entire Company dropdown */}
              <div
                className="flex items-center gap-2 w-fit h-[44px] px-4 rounded-[12px] bg-white cursor-pointer"
                style={{ border: '1px solid #e2e8f0' }}
              >
                <span className="text-[14px] font-semibold" style={{ color: '#202124' }}>Entire Company</span>
                <ChevronDown size={18} style={{ color: '#202124' }} />
              </div>

              {/* Controls row: ALL/CRM/PM | spacer | W/M/Y | filter icon */}
              <div className="flex items-center gap-3">
                {/* Category tabs */}
                <div className="flex items-center rounded-[10px] p-1" style={{ background: '#f3f4f6' }}>
                  {(['ALL', 'CRM', 'PM'] as AnalyticsTab[]).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setAnalyticsCategory(cat)}
                      className="h-[36px] px-4 rounded-lg text-[14px] font-semibold transition-colors"
                      style={{
                        background: analyticsCategory === cat ? '#00113b' : 'transparent',
                        color:      analyticsCategory === cat ? '#fff'     : '#4a5565',
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Spacer/filter bar */}
                <div className="flex-1 h-[36px] rounded-[10px]" style={{ background: '#f3f4f6' }} />

                <WMYToggle value={analyticsFilter} onChange={setAnalyticsFilter} />

                <button
                  className="w-[40px] h-[40px] flex items-center justify-center rounded-[10px]"
                  style={{ background: '#ebf0f4' }}
                >
                  <SlidersHorizontal size={20} style={{ color: '#4a5565' }} />
                </button>
              </div>

              {/* Multi-line chart */}
              <div className="flex gap-2">
                {/* Y-axis */}
                <div className="flex flex-col justify-between items-end pr-1" style={{ height: 236 }}>
                  {[80, 60, 40, 20, 0].map((v) => (
                    <span key={v} className="text-[12px] leading-none" style={{ color: '#999999' }}>{v}</span>
                  ))}
                </div>

                {/* SVG + X-axis */}
                <div className="flex flex-col flex-1">
                  <div className="relative" style={{ height: 236 }}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="absolute w-full"
                        style={{ height: 1, background: '#e2e8f0', top: `${(i / 4) * 100}%` }}
                      />
                    ))}
                    <svg
                      width="100%" height="236"
                      viewBox="0 0 1031 236"
                      preserveAspectRatio="none"
                      style={{ position: 'absolute', top: 0, left: 0 }}
                    >
                      <defs>
                        <linearGradient id="crmg" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#03a27d" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="#03a27d" stopOpacity="0.01" />
                        </linearGradient>
                        <linearGradient id="pmg" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8907b9" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="#8907b9" stopOpacity="0.01" />
                        </linearGradient>
                        <linearGradient id="payg" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#1048b9" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="#1048b9" stopOpacity="0.01" />
                        </linearGradient>
                      </defs>

                      {/* CRM */}
                      <path d={svgArea(crmValues, 1031, 236, 80)} fill="url(#crmg)" />
                      <polyline points={svgPoints(crmValues, 1031, 236, 80)} fill="none" stroke="#03a27d" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                      {crmValues.map((v, i) => (
                        <circle key={i} cx={(i / (crmValues.length - 1)) * 1031} cy={236 - (v / 80) * 236} r="4" fill="#03a27d" />
                      ))}

                      {/* PM */}
                      <path d={svgArea(pmValues, 1031, 236, 80)} fill="url(#pmg)" />
                      <polyline points={svgPoints(pmValues, 1031, 236, 80)} fill="none" stroke="#8907b9" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                      {pmValues.map((v, i) => (
                        <circle key={i} cx={(i / (pmValues.length - 1)) * 1031} cy={236 - (v / 80) * 236} r="4" fill="#8907b9" />
                      ))}

                      {/* Payment */}
                      <path d={svgArea(payValues, 1031, 236, 80)} fill="url(#payg)" />
                      <polyline points={svgPoints(payValues, 1031, 236, 80)} fill="none" stroke="#1048b9" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                      {payValues.map((v, i) => (
                        <circle key={i} cx={(i / (payValues.length - 1)) * 1031} cy={236 - (v / 80) * 236} r="4" fill="#1048b9" />
                      ))}
                    </svg>
                  </div>
                  <div className="w-full h-px mt-1" style={{ background: '#e2e8f0' }} />
                  <div className="flex justify-between mt-1">
                    {WEEKLY_DATA.map((d) => (
                      <span key={d.week} className="text-[12px]" style={{ color: '#999999' }}>{d.week}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-6">
                {[
                  { label: 'CRM Performance',     color: '#03a27d' },
                  { label: 'PM Performance',      color: '#8907b9' },
                  { label: 'Payment Performance', color: '#1048b9' },
                ].map((l) => (
                  <div key={l.label} className="flex items-center gap-2">
                    <div className="w-[14px] h-[14px] rounded-sm" style={{ background: l.color }} />
                    <span className="text-[14px] font-semibold" style={{ color: l.color }}>{l.label}</span>
                  </div>
                ))}
              </div>

              {/* Metric cards */}
              <div className="grid grid-cols-3 gap-4">
                {ANALYTICS_METRICS.map((m) => (
                  <div
                    key={m.id}
                    className="flex flex-col gap-2 rounded-[10px] p-4"
                    style={{ background: '#f8f9fa' }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-semibold" style={{ color: '#6a7282' }}>{m.title}</span>
                      <Info size={16} style={{ color: '#6a7282' }} />
                    </div>
                    <div className="flex items-end gap-1.5">
                      <span className="text-[24px] font-bold leading-none" style={{ color: '#101828' }}>{m.value}</span>
                      <span className="text-[14px] mb-0.5" style={{ color: '#6a7282' }}>{m.unit}</span>
                    </div>
                    <span className="text-[12px] font-semibold" style={{ color: m.changeColor }}>{m.change}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

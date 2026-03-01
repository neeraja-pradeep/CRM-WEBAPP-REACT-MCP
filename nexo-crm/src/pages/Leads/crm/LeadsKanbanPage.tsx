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
  MoreHorizontal,
  List,
  SlidersHorizontal,
} from 'lucide-react';
import AddLeadModal from '../../../components/shared/leads/AddLeadModal';
import LeadsFilterSidebar from '../../../components/shared/leads/LeadsFilterSidebar';

// ─────────────────────────────────────────────────────────────────────────────
// Interfaces
// ─────────────────────────────────────────────────────────────────────────────

type LeadStatus = 'New' | 'Active' | 'Attempted' | 'Pending' | 'Archive';
type ActiveTab  = 'All' | LeadStatus;

interface StatusTab {
  key:       ActiveTab;
  label:     string;
  dotColor?: string;
}

interface KanbanLead {
  id:              string;
  leadId:          string;
  name:            string;
  company:         string;
  product:         string;
  score:           number;
  avatarBg:        string;
  initials:        string;
  assigneeCount:   number;
  time:            string;
  status:          LeadStatus;
}

interface KanbanColumn {
  id:        LeadStatus;
  label:     string;
  headerBg:  string;
  dotColor:  string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Placeholder Data
// ─────────────────────────────────────────────────────────────────────────────

const STATUS_TABS: StatusTab[] = [
  { key: 'All',       label: 'All (24)'       },
  { key: 'New',       label: 'New (12)',       dotColor: '#1250d7' },
  { key: 'Active',    label: 'Active (8)',     dotColor: '#056e2c' },
  { key: 'Attempted', label: 'Attempted (5)', dotColor: '#ed9f32' },
  { key: 'Pending',   label: 'Pending (5)',   dotColor: '#a610e1' },
  { key: 'Archive',   label: 'Archive (5)',   dotColor: '#b9b9ba' },
];

const KANBAN_COLUMNS: KanbanColumn[] = [
  { id: 'New',       label: 'New',       headerBg: '#f0f5ff', dotColor: '#074adb' },
  { id: 'Attempted', label: 'Attempted', headerBg: '#fff8ed', dotColor: '#ed9f32' },
  { id: 'Active',    label: 'Active',    headerBg: '#f1fcf5', dotColor: '#056e2c' },
  { id: 'Pending',   label: 'Pending',   headerBg: '#fcf4ff', dotColor: '#a610e1' },
];

const KANBAN_LEADS: KanbanLead[] = [
  // New
  { id: '1',  leadId: 'L1001', name: 'Amit Patel',    company: 'StartupHub, Trivandrum',   product: 'CRM Software', score: 60, avatarBg: '#074adb', initials: 'AS', assigneeCount: 2, time: '2h ago', status: 'New'       },
  { id: '2',  leadId: 'L1002', name: 'Emma Martin',   company: 'TechVision, Bangalore',    product: 'ERP Suite',    score: 45, avatarBg: '#6a1b9a', initials: 'EM', assigneeCount: 2, time: '3h ago', status: 'New'       },
  { id: '3',  leadId: 'L1003', name: 'Lucas Parker',  company: 'Infoway, Kochi',           product: 'CRM Software', score: 75, avatarBg: '#f57c00', initials: 'LP', assigneeCount: 2, time: '4h ago', status: 'New'       },
  { id: '4',  leadId: 'L1004', name: 'Deepa Pillai',  company: 'Nexus IT, Chennai',        product: 'HR Software',  score: 88, avatarBg: '#2e7d32', initials: 'DP', assigneeCount: 2, time: '1h ago', status: 'New'       },
  { id: '5',  leadId: 'L1005', name: 'Amit Singh',    company: 'StartupHub, Trivandrum',   product: 'Analytics',    score: 60, avatarBg: '#074adb', initials: 'AS', assigneeCount: 2, time: '2h ago', status: 'New'       },
  // Attempted
  { id: '6',  leadId: 'L1006', name: 'Nisha Sharma',  company: 'BrightEdge, Mumbai',       product: 'CRM Software', score: 30, avatarBg: '#f9a825', initials: 'NS', assigneeCount: 2, time: '5h ago', status: 'Attempted' },
  { id: '7',  leadId: 'L1007', name: 'Arjun Singh',   company: 'CoreTech, Hyderabad',      product: 'ERP Suite',    score: 50, avatarBg: '#074adb', initials: 'AS', assigneeCount: 2, time: '2h ago', status: 'Attempted' },
  { id: '8',  leadId: 'L1008', name: 'Olivia Scott',  company: 'Quantum, Pune',            product: 'HR Software',  score: 65, avatarBg: '#afb42b', initials: 'OS', assigneeCount: 2, time: '3h ago', status: 'Attempted' },
  { id: '9',  leadId: 'L1009', name: 'Arjun Shah',    company: 'StartupHub, Trivandrum',   product: 'CRM Software', score: 40, avatarBg: '#074adb', initials: 'AS', assigneeCount: 2, time: '4h ago', status: 'Attempted' },
  { id: '10', leadId: 'L1010', name: 'Grace Miller',  company: 'Apex Solutions, Delhi',    product: 'Analytics',    score: 20, avatarBg: '#ad1457', initials: 'GM', assigneeCount: 2, time: '6h ago', status: 'Attempted' },
  // Active
  { id: '11', leadId: 'L1011', name: 'Amit Singh',    company: 'BrightEdge, Mumbai',       product: 'CRM Software', score: 80, avatarBg: '#074adb', initials: 'AS', assigneeCount: 2, time: '1h ago', status: 'Active'    },
  { id: '12', leadId: 'L1012', name: 'Clara Kim',     company: 'TechVision, Bangalore',    product: 'ERP Suite',    score: 90, avatarBg: '#00897b', initials: 'CK', assigneeCount: 2, time: '2h ago', status: 'Active'    },
  { id: '13', leadId: 'L1013', name: 'Irfan Khan',    company: 'CoreTech, Hyderabad',      product: 'CRM Software', score: 55, avatarBg: '#d32f2f', initials: 'IK', assigneeCount: 2, time: '3h ago', status: 'Active'    },
  { id: '14', leadId: 'L1014', name: 'Kavya Patel',   company: 'Infoway, Kochi',           product: 'HR Software',  score: 70, avatarBg: '#fb8c00', initials: 'KP', assigneeCount: 2, time: '4h ago', status: 'Active'    },
  // Pending
  { id: '15', leadId: 'L1015', name: 'Ganesh Singh',  company: 'StartupHub, Trivandrum',   product: 'CRM Software', score: 35, avatarBg: '#ad1457', initials: 'GS', assigneeCount: 2, time: '2h ago', status: 'Pending'   },
  { id: '16', leadId: 'L1016', name: 'Deepa Pillai',  company: 'Nexus IT, Chennai',        product: 'ERP Suite',    score: 45, avatarBg: '#2e7d32', initials: 'DP', assigneeCount: 2, time: '3h ago', status: 'Pending'   },
  { id: '17', leadId: 'L1017', name: 'Amit Singh',    company: 'Quantum, Pune',            product: 'Analytics',    score: 25, avatarBg: '#074adb', initials: 'AS', assigneeCount: 2, time: '5h ago', status: 'Pending'   },
  { id: '18', leadId: 'L1018', name: 'Lucas Parker',  company: 'BrightEdge, Mumbai',       product: 'CRM Software', score: 60, avatarBg: '#f57c00', initials: 'LP', assigneeCount: 2, time: '4h ago', status: 'Pending'   },
];

// ─────────────────────────────────────────────────────────────────────────────
// Page Component
// ─────────────────────────────────────────────────────────────────────────────

export default function LeadsKanbanPage() {
  const navigate = useNavigate();
  const [searchQuery,   setSearchQuery]   = useState('');
  const [teamsEnabled,  setTeamsEnabled]  = useState(false);
  const [activeTab,     setActiveTab]     = useState<ActiveTab>('All');
  const [crmExpanded,   setCrmExpanded]   = useState(true);
  const [selectedCards, setSelectedCards] = useState<string[]>([]);
  const [addLeadOpen,   setAddLeadOpen]   = useState(false);
  const [filterOpen,    setFilterOpen]    = useState(false);

  const filteredLeads =
    activeTab === 'All'
      ? KANBAN_LEADS
      : KANBAN_LEADS.filter((l) => l.status === activeTab);

  function getColumnLeads(colId: LeadStatus): KanbanLead[] {
    return filteredLeads.filter((l) => l.status === colId);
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

          {/* CRM — expanded, Leads active */}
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
                {/* Leads — ACTIVE */}
                <button
                  className="flex items-center h-[37px] pl-8 pr-4 rounded-[6px] w-full text-left"
                  style={{ background: '#eef2f7' }}
                  onClick={() => navigate('/crm/leads')}
                >
                  <span className="text-[14px] font-semibold" style={{ color: '#152856' }}>Leads</span>
                </button>
                <button
                  className="flex items-center h-[37px] pl-8 pr-4 rounded-[6px] w-full text-left hover:bg-white transition-colors"
                  onClick={() => navigate('/crm/tasks')}
                >
                  <span className="text-[14px]" style={{ color: '#4a5565' }}>Task</span>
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
            <span className="text-[12px]" style={{ color: '#7c7c7c' }}>CRM / Leads</span>
            <span className="text-[20px] font-extrabold" style={{ color: '#0f0f0f' }}>Leads</span>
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

          {/* TOOLBAR + TABS */}
          <div className="flex-shrink-0 px-6 pt-4 pb-3 flex flex-col gap-3">

            {/* Row 1: Search + filter | Teams toggle + Import + Add Lead */}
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
                    placeholder="Search Leads.."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 text-[14px] bg-transparent outline-none"
                    style={{ color: '#0f0f0f' }}
                  />
                </div>
                <button
                  className="w-[40px] h-[44px] flex items-center justify-center rounded-[8px] bg-white"
                  style={{ border: '1px solid #e2e8f0' }}
                  onClick={() => setFilterOpen(true)}
                >
                  <SlidersHorizontal size={16} style={{ color: '#4a5565' }} />
                </button>
              </div>

              {/* Teams toggle + Import + Add Lead */}
              <div className="flex items-center gap-3">

                {/* Teams toggle */}
                <div
                  className="flex items-center gap-2 px-3 h-[32px] rounded-[4px]"
                  style={{ background: '#eef6ff' }}
                >
                  <span className="text-[14px] font-medium" style={{ color: '#202124' }}>Teams</span>
                  <button
                    onClick={() => setTeamsEnabled(!teamsEnabled)}
                    className="relative w-[26px] h-[13px] rounded-[42px] flex-shrink-0 transition-colors"
                    style={{ background: teamsEnabled ? '#00113b' : '#eeecec' }}
                  >
                    <span
                      className="absolute top-[1px] w-[11px] h-[11px] rounded-full transition-all"
                      style={{
                        background: teamsEnabled ? '#ffffff' : '#acacac',
                        left: teamsEnabled ? '13px' : '1px',
                      }}
                    />
                  </button>
                </div>

                {/* Import Leads */}
                <button
                  className="flex items-center gap-2 h-[44px] px-4 rounded-[4px] text-[14px] font-semibold"
                  style={{ background: '#f3f4f6', color: '#364153' }}
                >
                  <Upload size={16} style={{ color: '#364153' }} />
                  Import Leads
                </button>

                {/* Add Lead */}
                <button
                  className="flex items-center gap-2 h-[44px] px-4 rounded-[4px] text-[14px] font-semibold"
                  style={{ background: '#00113b', color: '#ffffff' }}
                  onClick={() => setAddLeadOpen(true)}
                >
                  <Plus size={16} style={{ color: '#ffffff' }} />
                  Add Lead
                </button>

              </div>
            </div>

            {/* Row 2: Status tabs | sub-toolbar */}
            <div className="flex items-center justify-between">

              {/* Status tabs */}
              <div className="flex items-center gap-1">
                {STATUS_TABS.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className="flex items-center gap-1.5 h-[36px] px-4 rounded-[6px] text-[14px] transition-colors"
                    style={
                      activeTab === tab.key
                        ? { background: '#ebf0f4', color: '#152856', fontWeight: 600 }
                        : { background: '#fbfbfb', color: '#1a1a1a', fontWeight: 400 }
                    }
                  >
                    {tab.dotColor && (
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: tab.dotColor }}
                      />
                    )}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Sub-toolbar: columns icon + Kanban view selector */}
              <div className="flex items-center gap-2 flex-shrink-0">

                {/* Columns icon */}
                <button
                  className="w-[34px] h-[37px] flex items-center justify-center rounded bg-white"
                  style={{ border: '1px solid #e2e8f0' }}
                  onClick={() => setFilterOpen(true)}
                >
                  <div
                    className="w-[24px] h-[24px] flex items-center justify-center rounded-[3px]"
                    style={{ background: '#ebf0f4' }}
                  >
                    <SlidersHorizontal size={13} style={{ color: '#4a5565' }} />
                  </div>
                </button>

                {/* Kanban view selector — click chevron to switch to list view */}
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
                    onClick={() => navigate('/crm/leads')}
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
                const leads = getColumnLeads(col.id);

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
                      <span
                        className="text-[12px] font-medium px-2 py-0.5 rounded-full"
                        style={{ background: 'rgba(0,0,0,0.07)', color: '#4a5565' }}
                      >
                        {leads.length}
                      </span>
                    </div>

                    {/* Cards */}
                    <div
                      className="flex-1 overflow-y-auto px-3 pb-3 flex flex-col gap-3"
                      style={{ scrollbarWidth: 'thin' }}
                    >
                      {leads.map((lead) => {
                        const isSelected = selectedCards.includes(lead.id);
                        return (
                          <div
                            key={lead.id}
                            className="rounded-[12px] bg-white cursor-pointer"
                            style={{
                              padding: '16px',
                              boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                            }}
                            onClick={() => navigate(`/crm/leads/${lead.leadId}`)}
                          >
                            {/* Card top row */}
                            <div className="flex items-start gap-2 mb-3">

                              {/* Checkbox */}
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => toggleCard(lead.id)}
                                onClick={(e) => e.stopPropagation()}
                                className="w-4 h-4 rounded-[2px] mt-0.5 flex-shrink-0 cursor-pointer"
                              />

                              {/* Lead avatar: initials + score */}
                              <div
                                className="w-[29px] h-[30px] rounded-[4px] flex flex-col items-center justify-center flex-shrink-0"
                                style={{ background: lead.avatarBg }}
                              >
                                <span
                                  className="font-bold leading-none"
                                  style={{ fontSize: '10px', color: '#ffffff' }}
                                >
                                  {lead.initials}
                                </span>
                                <span
                                  className="font-bold leading-none mt-0.5"
                                  style={{ fontSize: '9px', color: 'rgba(255,255,255,0.85)' }}
                                >
                                  {lead.score}
                                </span>
                              </div>

                              {/* Name + company + product */}
                              <div className="flex-1 min-w-0">
                                <p
                                  className="leading-tight truncate"
                                  style={{ fontSize: '14px', color: '#000000' }}
                                >
                                  {lead.name}{' '}
                                  <span style={{ fontSize: '12px', color: '#535151' }}>
                                    ({lead.leadId})
                                  </span>
                                </p>
                                <p
                                  className="truncate mt-0.5"
                                  style={{ fontSize: '13px', color: '#201f1f' }}
                                >
                                  {lead.company}
                                </p>
                                <p
                                  className="truncate"
                                  style={{ fontSize: '12px', color: '#535151' }}
                                >
                                  {lead.product}
                                </p>
                              </div>

                              {/* Time */}
                              <span
                                className="flex-shrink-0 mt-0.5"
                                style={{ fontSize: '12px', color: '#959393' }}
                              >
                                {lead.time}
                              </span>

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
                                  +{lead.assigneeCount} more
                                </span>
                              </div>

                              {/* Action buttons */}
                              <div className="flex items-center gap-1">
                                <button
                                  className="w-[32px] h-[32px] flex items-center justify-center rounded-[4px]"
                                  style={{ background: '#f9fafb' }}
                                >
                                  <Eye size={14} style={{ color: '#4a5565' }} />
                                </button>
                                <button
                                  className="w-[32px] h-[32px] flex items-center justify-center rounded-[4px]"
                                  style={{ background: '#f9fafb' }}
                                >
                                  <MoreHorizontal size={14} style={{ color: '#4a5565' }} />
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

      {/* Add Lead Modal */}
      <AddLeadModal open={addLeadOpen} onClose={() => setAddLeadOpen(false)} />

      {/* Filter Sidebar */}
      <LeadsFilterSidebar open={filterOpen} onClose={() => setFilterOpen(false)} />
    </div>
  );
}

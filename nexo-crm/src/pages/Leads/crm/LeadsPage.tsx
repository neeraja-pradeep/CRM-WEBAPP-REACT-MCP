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
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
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

interface StatusBadgeStyle {
  bg:        string;
  dotColor:  string;
  textColor: string;
}

interface Lead {
  id:               string;
  slNo:             number;
  leadId:           string;
  name:             string;
  phone:            string;
  company:          string;
  product:          string;
  score:            number;
  assigneeOverflow: number;
  status:           LeadStatus;
  time:             string;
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

const STATUS_STYLES: Record<LeadStatus, StatusBadgeStyle> = {
  New:       { bg: '#e4eaf7', dotColor: '#1250d7', textColor: '#1250d7' },
  Active:    { bg: '#ebf4ee', dotColor: '#065727', textColor: '#065727' },
  Attempted: { bg: '#fcf2e3', dotColor: '#e2890d', textColor: '#e2890d' },
  Pending:   { bg: '#f3e9f7', dotColor: '#a610e1', textColor: '#a610e1' },
  Archive:   { bg: '#f0f0f0', dotColor: '#b9b9ba', textColor: '#6a7282' },
};

const LEADS: Lead[] = [
  { id: '1',  slNo: 1,  leadId: 'L0001', name: 'Amith Patel',   phone: '+91 9878787878', company: 'StartHub, Trivandrum',  product: 'CRM Software', score: 60,  assigneeOverflow: 2, status: 'New',       time: '2h' },
  { id: '2',  slNo: 2,  leadId: 'L0002', name: 'Priya Sharma',  phone: '+91 9812345678', company: 'TechVision, Bangalore', product: 'ERP Suite',     score: 100, assigneeOverflow: 2, status: 'Attempted', time: '2h' },
  { id: '3',  slNo: 3,  leadId: 'L0003', name: 'Rahul Nair',    phone: '+91 9999988888', company: 'Infoway, Kochi',        product: 'CRM Software', score: 30,  assigneeOverflow: 2, status: 'Active',    time: '2h' },
  { id: '4',  slNo: 4,  leadId: 'L0004', name: 'Sneha Pillai',  phone: '+91 9812300000', company: 'Nexus IT, Chennai',     product: 'HR Software',  score: 60,  assigneeOverflow: 2, status: 'Pending',   time: '2h' },
  { id: '5',  slNo: 5,  leadId: 'L0005', name: 'Amith Patel',   phone: '+91 9878787878', company: 'StartHub, Trivandrum',  product: 'CRM Software', score: 60,  assigneeOverflow: 2, status: 'New',       time: '2h' },
  { id: '6',  slNo: 6,  leadId: 'L0006', name: 'Kavya Menon',   phone: '+91 9876543210', company: 'BrightEdge, Mumbai',    product: 'Analytics',    score: 75,  assigneeOverflow: 2, status: 'New',       time: '3h' },
  { id: '7',  slNo: 7,  leadId: 'L0007', name: 'Arjun Reddy',   phone: '+91 9988776655', company: 'CoreTech, Hyderabad',   product: 'CRM Software', score: 45,  assigneeOverflow: 2, status: 'Archive',   time: '4h' },
  { id: '8',  slNo: 8,  leadId: 'L0008', name: 'Divya Singh',   phone: '+91 9870001234', company: 'Quantum, Pune',         product: 'ERP Suite',     score: 88,  assigneeOverflow: 2, status: 'Active',    time: '1h' },
  { id: '9',  slNo: 9,  leadId: 'L0009', name: 'Rohan Verma',   phone: '+91 9811223344', company: 'StartHub, Trivandrum',  product: 'CRM Software', score: 60,  assigneeOverflow: 2, status: 'New',       time: '2h' },
  { id: '10', slNo: 10, leadId: 'L0010', name: 'Anita Thomas',  phone: '+91 9900112233', company: 'Apex Solutions, Delhi', product: 'HR Software',  score: 20,  assigneeOverflow: 2, status: 'Attempted', time: '5h' },
];

const TOTAL_ITEMS = 234;

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function getScoreColor(score: number): string {
  if (score >= 80) return '#3d9808';
  if (score >= 50) return '#1250d7';
  return '#dc552f';
}

// ─────────────────────────────────────────────────────────────────────────────
// Page Component
// ─────────────────────────────────────────────────────────────────────────────

export default function LeadsPage() {
  const navigate = useNavigate();
  const [searchQuery,  setSearchQuery]  = useState('');
  const [teamsEnabled, setTeamsEnabled] = useState(false);
  const [activeTab,    setActiveTab]    = useState<ActiveTab>('All');
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [crmExpanded,  setCrmExpanded]  = useState(true);
  const [currentPage,  setCurrentPage]  = useState(1);
  const [addLeadOpen,  setAddLeadOpen]  = useState(false);
  const [filterOpen,   setFilterOpen]   = useState(false);
  const itemsPerPage = 10;

  const filteredLeads =
    activeTab === 'All' ? LEADS : LEADS.filter((l) => l.status === activeTab);

  const allSelected =
    filteredLeads.length > 0 && filteredLeads.every((l) => selectedRows.includes(l.id));

  function toggleSelectAll() {
    if (allSelected) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredLeads.map((l) => l.id));
    }
  }

  function toggleRow(id: string) {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  }

  const rangeStart = (currentPage - 1) * itemsPerPage + 1;
  const rangeEnd   = Math.min(currentPage * itemsPerPage, TOTAL_ITEMS);
  const totalPages = Math.ceil(TOTAL_ITEMS / itemsPerPage);

  return (
    <div className="flex h-screen overflow-hidden bg-white">

      {/* ═══════════════════════════════════ SIDEBAR ═══════════════════════════════════ */}
      <aside className="w-[236px] h-full flex flex-col flex-shrink-0" style={{ background: '#f8fafc' }}>

        {/* Logo */}
        <div className="h-[79px] flex items-center px-6 bg-white flex-shrink-0" style={{ borderBottom: '1px solid #e2e8f0' }}>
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

          {/* CRM — expanded with sub-items */}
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
          {/* Breadcrumb + Title */}
          <div className="flex flex-col gap-0.5">
            <span className="text-[12px]" style={{ color: '#7c7c7c' }}>CRM / Leads</span>
            <span className="text-[20px] font-extrabold" style={{ color: '#0f0f0f' }}>Leads</span>
          </div>

          {/* Right: bell + user */}
          <div className="flex items-center gap-3">
            <div
              className="relative w-[36px] h-[36px] flex items-center justify-center rounded"
              style={{ border: '1px solid #e2e8f0' }}
            >
              <Bell size={20} style={{ color: '#4a5565' }} />
              <div className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: '#c60303' }} />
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

        {/* SCROLLABLE CONTENT */}
        <main className="flex-1 overflow-y-auto p-6" style={{ background: '#f8fafc' }}>
          <div className="flex flex-col gap-4">

            {/* ── Toolbar Row ── */}
            <div className="flex items-center gap-3">

              {/* Search input */}
              <div
                className="flex items-center gap-2 flex-1 h-[44px] px-4 rounded-[8px] bg-white"
                style={{ border: '1px solid #e2e8f0' }}
              >
                <div className="flex items-center justify-center w-[24px] h-[24px]">
                  <Search size={16} style={{ color: '#848383' }} />
                </div>
                <input
                  type="text"
                  placeholder="Search Leads.."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-[#848383]"
                  style={{ color: '#0f0f0f' }}
                />
              </div>

              {/* Adjacent filter button */}
              <button
                className="w-[40px] h-[44px] flex items-center justify-center rounded-[8px] bg-white"
                style={{ border: '1px solid #e2e8f0' }}
                onClick={() => setFilterOpen(true)}
              >
                <SlidersHorizontal size={18} style={{ color: '#4a5565' }} />
              </button>

              {/* Teams toggle pill */}
              <div
                className="flex items-center gap-2 h-[32px] px-3 flex-shrink-0"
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
                      background: teamsEnabled ? '#ffffff' : '#acacac',
                      transition: 'left 0.2s',
                    }}
                  />
                </button>
              </div>

              {/* Import Leads */}
              <button
                className="flex items-center gap-2 h-[44px] px-4 text-[14px] font-semibold flex-shrink-0"
                style={{ background: '#f3f4f6', color: '#364153', borderRadius: 4 }}
              >
                <Upload size={16} style={{ color: '#364153' }} />
                Import Leads
              </button>

              {/* Add Lead */}
              <button
                className="flex items-center gap-2 h-[44px] px-4 text-[14px] font-semibold flex-shrink-0"
                style={{ background: '#00113b', color: '#ffffff', borderRadius: 4 }}
                onClick={() => setAddLeadOpen(true)}
              >
                <Plus size={16} />
                Add Lead
              </button>
            </div>

            {/* ── Status Tabs + Sub-toolbar (same row) ── */}
            <div
              className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px] bg-white"
              style={{ border: '1px solid #e2e8f0' }}
            >
              {/* Status tabs */}
              <div className="flex items-center gap-1 flex-wrap">
                {STATUS_TABS.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => { setActiveTab(tab.key); setCurrentPage(1); }}
                    className="flex items-center gap-2 h-[37px] px-3 rounded-[2px] text-[14px] transition-colors"
                    style={{
                      background: activeTab === tab.key ? '#ebf0f4' : '#fbfbfb',
                      color:      activeTab === tab.key ? '#152856'  : '#1a1a1a',
                    }}
                  >
                    {tab.dotColor && (
                      <div
                        className="w-[14px] h-[14px] rounded-full flex-shrink-0"
                        style={{ background: tab.dotColor }}
                      />
                    )}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Sub-toolbar: columns icon + List view dropdown */}
              <div className="flex items-center gap-2 flex-shrink-0">

                {/* Columns/filter icon button */}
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

                {/* List view dropdown */}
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
                    <span className="text-[14px] font-medium" style={{ color: '#000000' }}>List view</span>
                  </div>
                  <button
                    className="w-[26px] h-[27px] flex items-center justify-center rounded"
                    style={{ background: '#ebf0f4' }}
                    onClick={() => navigate('/crm/leads/kanban')}
                  >
                    <ChevronDown size={13} style={{ color: '#4a5565' }} />
                  </button>
                </div>
              </div>
            </div>

            {/* ── Table ── */}
            <div
              className="bg-white rounded-[10px] overflow-hidden"
              style={{ border: '1px solid #e2e8f0' }}
            >
              <div className="overflow-x-auto">
                <table className="w-full border-collapse" style={{ minWidth: 1100 }}>

                  {/* Header */}
                  <thead>
                    <tr style={{ background: '#ebf0f4' }}>
                      {/* Checkbox */}
                      <th className="w-[41px] px-[10px] py-[12px] text-left">
                        <input
                          type="checkbox"
                          checked={allSelected}
                          onChange={toggleSelectAll}
                          className="w-[18px] h-[18px] rounded-[2px] cursor-pointer accent-[#00113b]"
                        />
                      </th>
                      <th className="w-[60px] px-[10px] py-[12px] text-left text-[14px] font-semibold whitespace-nowrap" style={{ color: '#0f0f0f' }}>Sl NO.</th>
                      <th className="w-[87px] px-[10px] py-[12px] text-left text-[14px] font-semibold" style={{ color: '#000000' }}>ID</th>
                      <th className="w-[150px] px-[10px] py-[12px] text-left text-[14px] font-semibold" style={{ color: '#0f0f0f' }}>NAME</th>
                      <th className="w-[180px] px-[10px] py-[12px] text-left text-[14px] font-semibold" style={{ color: '#0f0f0f' }}>COMPANY</th>
                      <th className="w-[170px] px-[10px] py-[12px] text-left text-[14px] font-semibold whitespace-nowrap" style={{ color: '#0f0f0f' }}>PRODUCT INTERESTED</th>
                      <th className="w-[104px] px-[10px] py-[12px] text-left text-[14px] font-semibold whitespace-nowrap" style={{ color: '#0f0f0f' }}>LEAD SCORE</th>
                      <th className="w-[130px] px-[10px] py-[12px] text-left text-[14px] font-semibold" style={{ color: '#0f0f0f' }}>ASSIGNEES</th>
                      <th className="w-[120px] px-[10px] py-[12px] text-left text-[14px] font-semibold" style={{ color: '#0f0f0f' }}>STATUS</th>
                      <th className="w-[43px] px-[10px] py-[12px]" />
                      <th className="w-[83px] px-[10px] py-[12px]" />
                    </tr>
                  </thead>

                  {/* Body */}
                  <tbody>
                    {filteredLeads.map((lead) => {
                      const ss         = STATUS_STYLES[lead.status];
                      const isSelected = selectedRows.includes(lead.id);

                      return (
                        <tr
                          key={lead.id}
                          className="border-t cursor-pointer"
                          style={{
                            background:  isSelected ? '#eef6ff' : '#ffffff',
                            borderColor: '#e2e8f0',
                          }}
                          onClick={() => navigate(`/crm/leads/${lead.leadId}`)}
                        >
                          {/* Checkbox */}
                          <td
                            className="w-[41px] px-[10px] py-[14px]"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleRow(lead.id)}
                              className="w-[16px] h-[16px] rounded-[2px] cursor-pointer accent-[#00113b]"
                            />
                          </td>

                          {/* Sl NO. */}
                          <td className="w-[60px] px-[10px] py-[14px] text-[14px]" style={{ color: '#0f0f0f' }}>
                            {lead.slNo}
                          </td>

                          {/* ID */}
                          <td className="w-[87px] px-[10px] py-[14px] text-[14px]" style={{ color: '#000000' }}>
                            {lead.leadId}
                          </td>

                          {/* Name + Phone (two lines) */}
                          <td className="w-[150px] px-[10px] py-[10px]">
                            <div className="flex flex-col gap-0.5">
                              <span className="text-[14px]" style={{ color: '#0f0f0f' }}>{lead.name}</span>
                              <span className="text-[12px]" style={{ color: '#7c7c7c' }}>{lead.phone}</span>
                            </div>
                          </td>

                          {/* Company */}
                          <td className="w-[180px] px-[10px] py-[14px] text-[14px]" style={{ color: '#0f0f0f' }}>
                            {lead.company}
                          </td>

                          {/* Product */}
                          <td className="w-[170px] px-[10px] py-[14px] text-[14px]" style={{ color: '#0f0f0f' }}>
                            {lead.product}
                          </td>

                          {/* Lead Score — colored number */}
                          <td className="w-[104px] px-[10px] py-[14px]">
                            <span
                              className="text-[14px] font-semibold"
                              style={{ color: getScoreColor(lead.score) }}
                            >
                              {lead.score}
                            </span>
                          </td>

                          {/* Assignees — stacked avatar circles + overflow count */}
                          <td className="w-[130px] px-[10px] py-[14px]">
                            <div className="flex items-center gap-1.5">
                              <div className="relative flex-shrink-0" style={{ width: 40, height: 23 }}>
                                <div
                                  className="absolute flex items-center justify-center text-[10px] font-semibold text-white"
                                  style={{
                                    width: 23, height: 23,
                                    borderRadius: '50%',
                                    background: '#6a7282',
                                    left: 0,
                                    border: '2px solid #ffffff',
                                    zIndex: 2,
                                  }}
                                >
                                  A
                                </div>
                                <div
                                  className="absolute flex items-center justify-center text-[10px] font-semibold text-white"
                                  style={{
                                    width: 23, height: 23,
                                    borderRadius: '50%',
                                    background: '#4a5565',
                                    left: 14,
                                    border: '2px solid #ffffff',
                                    zIndex: 1,
                                  }}
                                >
                                  B
                                </div>
                              </div>
                              <span className="text-[12px]" style={{ color: '#424141' }}>
                                +{lead.assigneeOverflow} more
                              </span>
                            </div>
                          </td>

                          {/* Status badge — pill with dot */}
                          <td className="w-[120px] px-[10px] py-[14px]">
                            <div
                              className="inline-flex items-center gap-1.5 px-2 py-1"
                              style={{ background: ss.bg, borderRadius: 4, minWidth: 80 }}
                            >
                              <div
                                className="w-2 h-2 rounded-full flex-shrink-0"
                                style={{ background: ss.dotColor }}
                              />
                              <span
                                className="text-[12px] font-medium"
                                style={{ color: ss.textColor }}
                              >
                                {lead.status}
                              </span>
                            </div>
                          </td>

                          {/* Time */}
                          <td className="w-[43px] px-[10px] py-[14px] text-[14px]" style={{ color: '#0f0f0f' }}>
                            {lead.time}
                          </td>

                          {/* Actions: Eye + More */}
                          <td className="w-[83px] px-[10px] py-[14px]">
                            <div className="flex items-center gap-2">
                              <button
                                className="w-[32px] h-[32px] flex items-center justify-center rounded"
                                style={{ background: '#f9fafb', border: '1px solid #e2e8f0' }}
                              >
                                <Eye size={15} style={{ color: '#4a5565' }} />
                              </button>
                              <button
                                className="w-[32px] h-[32px] flex items-center justify-center rounded"
                                style={{ background: '#f9fafb', border: '1px solid #e2e8f0' }}
                              >
                                <MoreHorizontal size={15} style={{ color: '#4a5565' }} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ── Pagination ── */}
            <div
              className="flex items-center justify-between h-[59px] px-4 bg-white rounded-[8px]"
              style={{ border: '1px solid #e2e8f0' }}
            >
              {/* Items per page */}
              <div className="flex items-center gap-2">
                <span className="text-[14px]" style={{ color: '#7c7c7c' }}>Items per page:</span>
                <div
                  className="flex items-center gap-1 px-3 h-[35px] rounded-[8px] bg-white cursor-pointer"
                  style={{ border: '1px solid #e2e8f0' }}
                >
                  <span className="text-[16px]" style={{ color: '#0f0f0f' }}>{itemsPerPage}</span>
                  <ChevronDown size={14} style={{ color: '#4a5565' }} />
                </div>
              </div>

              {/* Range text + nav buttons */}
              <div className="flex items-center gap-3">
                <span className="text-[14px]" style={{ color: '#0f0f0f' }}>
                  {rangeStart} - {rangeEnd} of {TOTAL_ITEMS}
                </span>

                <div className="flex items-center gap-1">
                  {/* First page */}
                  <button
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage === 1}
                    className="w-[40px] h-[40px] flex items-center justify-center rounded-[10px] transition-colors"
                    style={{
                      background:  '#ffffff',
                      border:      '1px solid #e2e8f0',
                      opacity:     currentPage === 1 ? 0.4 : 1,
                    }}
                  >
                    <ChevronsLeft size={17} style={{ color: '#4a5565' }} />
                  </button>

                  {/* Previous */}
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="w-[40px] h-[40px] flex items-center justify-center rounded-[10px] transition-colors"
                    style={{
                      background: '#ffffff',
                      border:     '1px solid #e2e8f0',
                      opacity:    currentPage === 1 ? 0.4 : 1,
                    }}
                  >
                    <ChevronLeft size={17} style={{ color: '#4a5565' }} />
                  </button>

                  {/* Next */}
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="w-[40px] h-[40px] flex items-center justify-center rounded-[10px] transition-colors"
                    style={{
                      background: '#ffffff',
                      border:     '1px solid #e2e8f0',
                      opacity:    currentPage === totalPages ? 0.4 : 1,
                    }}
                  >
                    <ChevronRight size={17} style={{ color: '#4a5565' }} />
                  </button>

                  {/* Last page */}
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage === totalPages}
                    className="w-[40px] h-[40px] flex items-center justify-center rounded-[10px] transition-colors"
                    style={{
                      background: '#ffffff',
                      border:     '1px solid #e2e8f0',
                      opacity:    currentPage === totalPages ? 0.4 : 1,
                    }}
                  >
                    <ChevronsRight size={17} style={{ color: '#4a5565' }} />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* Add Lead Modal */}
      <AddLeadModal open={addLeadOpen} onClose={() => setAddLeadOpen(false)} />

      {/* Filter Sidebar */}
      <LeadsFilterSidebar open={filterOpen} onClose={() => setFilterOpen(false)} />
    </div>
  );
}

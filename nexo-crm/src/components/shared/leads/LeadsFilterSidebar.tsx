import { useState } from 'react';
import {
  X,
  ChevronDown,
  ChevronUp,
  Search,
  Calendar,
  UserCircle,
  Activity,
  Star,
  DollarSign,
  Info,
} from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// Interfaces
// ─────────────────────────────────────────────────────────────────────────────

interface LeadsFilterSidebarProps {
  open: boolean;
  onClose: () => void;
}

interface FilterState {
  leadSource: string[];
  productInterested: string[];
  companyName: string;
  cityName: string;
  stateName: string;
  countryName: string;
  leadOwner: string;
  selectedUsers: string[];
  assignedTeam: string[];
  lastUpdated: string;
  dateFrom: string;
  dateTo: string;
  followUpStatus: string[];
  taskStatus: string[];
  priority: string;
  expectedDealValue: string;
  valueFrom: string;
  valueTo: string;
  quantityMin: string;
  quantityMax: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Placeholder Data
// ─────────────────────────────────────────────────────────────────────────────

const LEAD_SOURCES = ['Website', 'Manual', 'Referral', 'Campaign'];
const PRODUCTS = ['CRM Software', 'PMO', 'HR'];
const USERS = [
  { name: 'Amit Patel', id: '#L001' },
  { name: 'Arnav Sharma', id: '#L001' },
  { name: 'Alexa Mathew', id: '#L001' },
];
const TEAMS = ['Sales', 'Marketing', 'Support'];
const FOLLOWUP_STATUSES = ['Overdue', 'Pending', 'Completed'];
const TASK_STATUSES = ['Overdue', 'Pending', 'Completed'];

const DEFAULT_FILTERS: FilterState = {
  leadSource: [],
  productInterested: [],
  companyName: '',
  cityName: '',
  stateName: '',
  countryName: '',
  leadOwner: 'All',
  selectedUsers: [],
  assignedTeam: [],
  lastUpdated: 'Today',
  dateFrom: '01-02-2026',
  dateTo: '01-02-2026',
  followUpStatus: [],
  taskStatus: [],
  priority: 'High',
  expectedDealValue: 'Greater Than',
  valueFrom: '₹1000',
  valueTo: '₹5000',
  quantityMin: '',
  quantityMax: '',
};

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

export default function LeadsFilterSidebar({ open, onClose }: LeadsFilterSidebarProps) {
  const [filters, setFilters] = useState<FilterState>({ ...DEFAULT_FILTERS });
  const [userSearch, setUserSearch] = useState('');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    leadInfo: true,
    ownership: true,
    activity: true,
    priority: true,
    value: true,
  });

  function toggleSection(key: string) {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function toggleCheckbox(field: keyof FilterState, value: string) {
    setFilters((prev) => {
      const arr = prev[field] as string[];
      return {
        ...prev,
        [field]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
      };
    });
  }

  function setField<K extends keyof FilterState>(field: K, value: FilterState[K]) {
    setFilters((prev) => ({ ...prev, [field]: value }));
  }

  function handleReset() {
    setFilters({ ...DEFAULT_FILTERS });
    setUserSearch('');
  }

  const activeCount = [
    filters.leadSource.length > 0,
    filters.productInterested.length > 0,
    filters.companyName,
    filters.cityName,
    filters.stateName,
    filters.countryName,
    filters.leadOwner !== 'All',
    filters.selectedUsers.length > 0,
    filters.assignedTeam.length > 0,
    filters.followUpStatus.length > 0,
    filters.taskStatus.length > 0,
  ].filter(Boolean).length;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(52, 49, 49, 0.5)' }}
        onClick={onClose}
      />

      {/* Filter panel */}
      <div
        className="relative flex flex-col bg-white h-full"
        style={{
          width: 359,
          borderRadius: '12px 0 0 12px',
          boxShadow: '-4px 0 24px rgba(0,0,0,0.12)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 flex-shrink-0" style={{ height: 56, borderBottom: '1px solid #e2e8f0' }}>
          <span className="text-[14px] font-medium" style={{ color: '#555e67' }}>Filter by:</span>
          <button
            onClick={onClose}
            className="w-[28px] h-[28px] flex items-center justify-center rounded-[4px] hover:bg-gray-100 transition-colors"
          >
            <X size={18} style={{ color: '#555e67' }} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-5 py-4" style={{ scrollbarWidth: 'thin' }}>
          <div className="flex flex-col gap-5">

            {/* ═══════════════ Section 1: Lead Information ═══════════════ */}
            <SectionHeader
              icon={<Info size={16} style={{ color: '#555e67' }} />}
              title="Lead Information"
              expanded={expandedSections.leadInfo}
              onToggle={() => toggleSection('leadInfo')}
            />
            {expandedSections.leadInfo && (
              <div className="flex flex-col gap-4 ml-1">

                {/* Lead Source */}
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Lead Source</span>
                  <div className="flex flex-col gap-2">
                    {LEAD_SOURCES.map((source) => (
                      <label key={source} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.leadSource.includes(source)}
                          onChange={() => toggleCheckbox('leadSource', source)}
                          className="w-[16px] h-[16px] rounded-[2px] cursor-pointer accent-[#152856]"
                        />
                        <span className="text-[13px]" style={{ color: '#364153' }}>{source}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Product Interested */}
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Product Interested</span>
                  <div className="flex flex-col gap-2">
                    {PRODUCTS.map((product) => (
                      <label key={product} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.productInterested.includes(product)}
                          onChange={() => toggleCheckbox('productInterested', product)}
                          className="w-[16px] h-[16px] rounded-[2px] cursor-pointer accent-[#152856]"
                        />
                        <span className="text-[13px]" style={{ color: '#364153' }}>{product}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Company Name */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Company Name</span>
                  <input
                    type="text"
                    placeholder="e.g, Starthub"
                    value={filters.companyName}
                    onChange={(e) => setField('companyName', e.target.value)}
                    className="w-full h-[40px] px-3 rounded-[6px] text-[13px] outline-none"
                    style={{ border: '1px solid #e2e8f0', color: '#0f0f0f' }}
                  />
                </div>

                {/* City / State */}
                <div className="flex gap-3">
                  <div className="flex flex-col gap-1.5 flex-1">
                    <span className="text-[13px] font-medium" style={{ color: '#364153' }}>City Name</span>
                    <input
                      type="text"
                      placeholder="e.g, Kollam"
                      value={filters.cityName}
                      onChange={(e) => setField('cityName', e.target.value)}
                      className="w-full h-[40px] px-3 rounded-[6px] text-[13px] outline-none"
                      style={{ border: '1px solid #e2e8f0', color: '#0f0f0f', maxWidth: 150 }}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 flex-1">
                    <span className="text-[13px] font-medium" style={{ color: '#364153' }}>State Name</span>
                    <input
                      type="text"
                      placeholder="e.g, Kerala"
                      value={filters.stateName}
                      onChange={(e) => setField('stateName', e.target.value)}
                      className="w-full h-[40px] px-3 rounded-[6px] text-[13px] outline-none"
                      style={{ border: '1px solid #e2e8f0', color: '#0f0f0f', maxWidth: 150 }}
                    />
                  </div>
                </div>

                {/* Country Name */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Country Name</span>
                  <input
                    type="text"
                    placeholder="e.g, India"
                    value={filters.countryName}
                    onChange={(e) => setField('countryName', e.target.value)}
                    className="w-full h-[40px] px-3 rounded-[6px] text-[13px] outline-none"
                    style={{ border: '1px solid #e2e8f0', color: '#0f0f0f' }}
                  />
                </div>
              </div>
            )}

            {/* Divider */}
            <div style={{ borderTop: '1px solid #e2e8f0' }} />

            {/* ═══════════════ Section 2: Ownership & Assignment ═══════════════ */}
            <SectionHeader
              icon={<UserCircle size={16} style={{ color: '#555e67' }} />}
              title="Ownership & Assignment"
              expanded={expandedSections.ownership}
              onToggle={() => toggleSection('ownership')}
            />
            {expandedSections.ownership && (
              <div className="flex flex-col gap-4 ml-1">

                {/* Lead Owner */}
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Lead Owner</span>
                  <div className="flex items-center gap-4">
                    {['All', 'Me', 'Unassigned'].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer">
                        <div
                          className="w-[16px] h-[16px] rounded-[80px] flex items-center justify-center"
                          style={{ border: filters.leadOwner === option ? 'none' : '1.5px solid #9ca3af', background: filters.leadOwner === option ? '#152856' : 'transparent' }}
                        >
                          {filters.leadOwner === option && (
                            <div className="w-[6px] h-[6px] rounded-full bg-white" />
                          )}
                        </div>
                        <span className="text-[13px]" style={{ color: '#364153' }}>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Select Users */}
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Select Users</span>
                  <div
                    className="rounded-[12px] p-4 flex flex-col gap-3"
                    style={{ border: '1px solid #e2e8f0' }}
                  >
                    {USERS.map((user) => (
                      <label key={user.name} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.selectedUsers.includes(user.name)}
                          onChange={() => toggleCheckbox('selectedUsers', user.name)}
                          className="w-[16px] h-[16px] rounded-[2px] cursor-pointer accent-[#152856]"
                        />
                        <span className="text-[13px]" style={{ color: '#364153' }}>{user.name}</span>
                        <span className="text-[11px]" style={{ color: '#9ca3af' }}>{user.id}</span>
                      </label>
                    ))}
                    {/* Search user input */}
                    <div
                      className="flex items-center gap-2 h-[36px] px-3 rounded-[6px]"
                      style={{ border: '1px solid #e2e8f0' }}
                    >
                      <Search size={14} style={{ color: '#9ca3af' }} />
                      <input
                        type="text"
                        placeholder="Search user.."
                        value={userSearch}
                        onChange={(e) => setUserSearch(e.target.value)}
                        className="flex-1 text-[12px] bg-transparent outline-none placeholder:text-[#9ca3af]"
                        style={{ color: '#0f0f0f' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Assigned Team */}
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Assigned Team</span>
                  <div className="flex flex-col gap-2">
                    {TEAMS.map((team) => (
                      <label key={team} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.assignedTeam.includes(team)}
                          onChange={() => toggleCheckbox('assignedTeam', team)}
                          className="w-[16px] h-[16px] rounded-[2px] cursor-pointer accent-[#152856]"
                        />
                        <span className="text-[13px]" style={{ color: '#364153' }}>{team}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Divider */}
            <div style={{ borderTop: '1px solid #e2e8f0' }} />

            {/* ═══════════════ Section 3: Activity & Engagement ═══════════════ */}
            <SectionHeader
              icon={<Activity size={16} style={{ color: '#555e67' }} />}
              title="Activity & Engagement"
              expanded={expandedSections.activity}
              onToggle={() => toggleSection('activity')}
            />
            {expandedSections.activity && (
              <div className="flex flex-col gap-4 ml-1">

                {/* Last Updated */}
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Last Updated</span>
                  <div className="flex items-center gap-4">
                    {['Today', 'This week', 'This month'].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer">
                        <div
                          className="w-[16px] h-[16px] rounded-[80px] flex items-center justify-center"
                          style={{ border: filters.lastUpdated === option ? 'none' : '1.5px solid #9ca3af', background: filters.lastUpdated === option ? '#152856' : 'transparent' }}
                        >
                          {filters.lastUpdated === option && (
                            <div className="w-[6px] h-[6px] rounded-full bg-white" />
                          )}
                        </div>
                        <span className="text-[13px]" style={{ color: '#364153' }}>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* From / To dates */}
                <div className="flex gap-3">
                  <div className="flex flex-col gap-1.5 flex-1">
                    <span className="text-[13px] font-medium" style={{ color: '#364153' }}>From</span>
                    <div
                      className="flex items-center h-[40px] px-3 rounded-[6px]"
                      style={{ border: '1px solid #e2e8f0', maxWidth: 150 }}
                    >
                      <input
                        type="text"
                        value={filters.dateFrom}
                        onChange={(e) => setField('dateFrom', e.target.value)}
                        className="flex-1 text-[13px] bg-transparent outline-none"
                        style={{ color: '#0f0f0f' }}
                      />
                      <button
                        className="w-[32px] h-[32px] flex items-center justify-center rounded-[3px] flex-shrink-0"
                        style={{ background: '#efefef' }}
                      >
                        <Calendar size={14} style={{ color: '#555e67' }} />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 flex-1">
                    <span className="text-[13px] font-medium" style={{ color: '#364153' }}>To</span>
                    <div
                      className="flex items-center h-[40px] px-3 rounded-[6px]"
                      style={{ border: '1px solid #e2e8f0', maxWidth: 150 }}
                    >
                      <input
                        type="text"
                        value={filters.dateTo}
                        onChange={(e) => setField('dateTo', e.target.value)}
                        className="flex-1 text-[13px] bg-transparent outline-none"
                        style={{ color: '#0f0f0f' }}
                      />
                      <button
                        className="w-[32px] h-[32px] flex items-center justify-center rounded-[3px] flex-shrink-0"
                        style={{ background: '#efefef' }}
                      >
                        <Calendar size={14} style={{ color: '#555e67' }} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Follow-up Status */}
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Follow-up Status</span>
                  <div className="flex flex-col gap-2">
                    {FOLLOWUP_STATUSES.map((status) => (
                      <label key={status} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.followUpStatus.includes(status)}
                          onChange={() => toggleCheckbox('followUpStatus', status)}
                          className="w-[16px] h-[16px] rounded-[2px] cursor-pointer accent-[#152856]"
                        />
                        <span className="text-[13px]" style={{ color: '#364153' }}>{status}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Task Status */}
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Task Status</span>
                  <div className="flex flex-col gap-2">
                    {TASK_STATUSES.map((status) => (
                      <label key={`task-${status}`} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.taskStatus.includes(status)}
                          onChange={() => toggleCheckbox('taskStatus', status)}
                          className="w-[16px] h-[16px] rounded-[2px] cursor-pointer accent-[#152856]"
                        />
                        <span className="text-[13px]" style={{ color: '#364153' }}>{status}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Divider */}
            <div style={{ borderTop: '1px solid #e2e8f0' }} />

            {/* ═══════════════ Section 4: Priority ═══════════════ */}
            <SectionHeader
              icon={<Star size={16} style={{ color: '#555e67' }} />}
              title="Priority"
              expanded={expandedSections.priority}
              onToggle={() => toggleSection('priority')}
            />
            {expandedSections.priority && (
              <div className="flex flex-col gap-4 ml-1">
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Priority</span>
                  <div className="flex items-center gap-4">
                    {['High', 'Medium', 'Low'].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer">
                        <div
                          className="w-[16px] h-[16px] rounded-[80px] flex items-center justify-center"
                          style={{ border: filters.priority === option ? 'none' : '1.5px solid #9ca3af', background: filters.priority === option ? '#152856' : 'transparent' }}
                        >
                          {filters.priority === option && (
                            <div className="w-[6px] h-[6px] rounded-full bg-white" />
                          )}
                        </div>
                        <span className="text-[13px]" style={{ color: '#364153' }}>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Divider */}
            <div style={{ borderTop: '1px solid #e2e8f0' }} />

            {/* ═══════════════ Section 5: Value & Quantity ═══════════════ */}
            <SectionHeader
              icon={<DollarSign size={16} style={{ color: '#555e67' }} />}
              title="Value & Quantity"
              expanded={expandedSections.value}
              onToggle={() => toggleSection('value')}
            />
            {expandedSections.value && (
              <div className="flex flex-col gap-4 ml-1">

                {/* Expected Deal Value */}
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Expected Deal Value</span>
                  <div className="flex items-center gap-4">
                    {['Greater Than', 'Less Than', 'Between'].map((option) => (
                      <label key={option} className="flex items-center gap-2 cursor-pointer">
                        <div
                          className="w-[16px] h-[16px] rounded-[80px] flex items-center justify-center"
                          style={{ border: filters.expectedDealValue === option ? 'none' : '1.5px solid #9ca3af', background: filters.expectedDealValue === option ? '#152856' : 'transparent' }}
                        >
                          {filters.expectedDealValue === option && (
                            <div className="w-[6px] h-[6px] rounded-full bg-white" />
                          )}
                        </div>
                        <span className="text-[13px]" style={{ color: '#364153' }}>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* From / To values */}
                <div className="flex gap-3">
                  <div className="flex flex-col gap-1.5 flex-1">
                    <span className="text-[13px] font-medium" style={{ color: '#364153' }}>From</span>
                    <input
                      type="text"
                      value={filters.valueFrom}
                      onChange={(e) => setField('valueFrom', e.target.value)}
                      className="w-full h-[40px] px-3 rounded-[6px] text-[13px] outline-none"
                      style={{ border: '1px solid #e2e8f0', color: '#0f0f0f', maxWidth: 150 }}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 flex-1">
                    <span className="text-[13px] font-medium" style={{ color: '#364153' }}>To</span>
                    <input
                      type="text"
                      value={filters.valueTo}
                      onChange={(e) => setField('valueTo', e.target.value)}
                      className="w-full h-[40px] px-3 rounded-[6px] text-[13px] outline-none"
                      style={{ border: '1px solid #e2e8f0', color: '#0f0f0f', maxWidth: 150 }}
                    />
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex gap-3">
                  <div className="flex flex-col gap-1.5 flex-1">
                    <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Min</span>
                    <input
                      type="text"
                      placeholder="Min"
                      value={filters.quantityMin}
                      onChange={(e) => setField('quantityMin', e.target.value)}
                      className="w-full h-[40px] px-3 rounded-[6px] text-[13px] outline-none"
                      style={{ border: '1px solid #e2e8f0', color: '#0f0f0f', maxWidth: 150 }}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 flex-1">
                    <span className="text-[13px] font-medium" style={{ color: '#364153' }}>Max</span>
                    <input
                      type="text"
                      placeholder="Max"
                      value={filters.quantityMax}
                      onChange={(e) => setField('quantityMax', e.target.value)}
                      className="w-full h-[40px] px-3 rounded-[6px] text-[13px] outline-none"
                      style={{ border: '1px solid #e2e8f0', color: '#0f0f0f', maxWidth: 150 }}
                    />
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Footer — sticky */}
        <div
          className="flex items-center justify-end gap-3 px-5 flex-shrink-0"
          style={{ height: 68, borderTop: '1px solid #e2e8f0', background: '#ffffff' }}
        >
          <button
            onClick={handleReset}
            className="flex items-center justify-center h-[40px] text-[14px] font-medium"
            style={{ background: '#f3f4f6', color: '#364153', borderRadius: 4, minWidth: 100 }}
          >
            Reset All
          </button>
          <button
            onClick={onClose}
            className="flex items-center justify-center h-[40px] text-[14px] font-medium"
            style={{ background: '#152856', color: '#ffffff', borderRadius: 4, minWidth: 138 }}
          >
            Apply Filters{activeCount > 0 ? `(${activeCount})` : ''}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Section Header sub-component
// ─────────────────────────────────────────────────────────────────────────────

function SectionHeader({
  icon,
  title,
  expanded,
  onToggle,
}: {
  icon: React.ReactNode;
  title: string;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-2 w-full text-left"
    >
      {icon}
      <span className="text-[14px] font-semibold flex-1" style={{ color: '#000000' }}>{title}</span>
      {expanded ? (
        <ChevronUp size={16} style={{ color: '#555e67' }} />
      ) : (
        <ChevronDown size={16} style={{ color: '#555e67' }} />
      )}
    </button>
  );
}

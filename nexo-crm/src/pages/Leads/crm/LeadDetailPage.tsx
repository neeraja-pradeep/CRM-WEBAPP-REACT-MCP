import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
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
  Phone,
  MessageCircle,
  Copy,
  Zap,
  User,
  RefreshCw,
  CheckSquare,
  FileText,
  Activity,
  Paperclip,
  Receipt,
  MoreHorizontal,
  X,
  Download,
  Trash2,
  Pencil,
  Eye,
  Plus,
  Calendar,
  Clock,
  Upload,
} from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// Interfaces
// ─────────────────────────────────────────────────────────────────────────────

interface AccordionSection {
  id:    string;
  label: string;
  Icon:  LucideIcon;
}

interface ActionCardProps {
  title:         string;
  type:          string;
  date:          string;
  time:          string;
  priority:      string;
  priorityColor: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Placeholder Data
// ─────────────────────────────────────────────────────────────────────────────

const ACCORDION_SECTIONS: AccordionSection[] = [
  { id: 'followups',   label: 'Follow-ups',   Icon: RefreshCw   },
  { id: 'tasks',       label: 'Tasks',        Icon: CheckSquare },
  { id: 'notes',       label: 'Notes',        Icon: FileText    },
  { id: 'activitylog', label: 'Activity log', Icon: Activity    },
  { id: 'assignees',   label: 'Assignees',    Icon: Users       },
  { id: 'attachments', label: 'Attachments',  Icon: Paperclip   },
  { id: 'quotes',      label: 'Quotes',       Icon: Receipt     },
  { id: 'calllogs',    label: 'Call Logs',    Icon: Phone       },
];

const STATUS_OPTIONS = ['New', 'Active', 'Attempted', 'Pending', 'Archive'] as const;

const STATUS_DOT: Record<string, string> = {
  New:       '#1250d7',
  Active:    '#0e8f3d',
  Attempted: '#ed9f32',
  Pending:   '#a610e1',
  Archive:   '#b9b9ba',
};

const FOLLOWUPS = [
  { id: 'f1', title: 'Call - Anil Kumar',   type: 'Invoice',   date: 'Today',    time: '9.45 am',  priority: 'High',   priorityColor: '#e71111' },
  { id: 'f2', title: 'Email - Priya Singh', type: 'Follow-up', date: 'Tomorrow', time: '11.00 am', priority: 'Medium', priorityColor: '#ed9f32' },
  { id: 'f3', title: 'Meeting - Rahul Dev', type: 'Proposal',  date: 'Feb 12',   time: '2.00 pm',  priority: 'Low',    priorityColor: '#056e2c' },
];

const TASKS = [
  { id: 't1', title: 'Call - Anil Kumar',     type: 'Invoice',  date: 'Today',    time: '9.45 am',  priority: 'High',   priorityColor: '#e71111' },
  { id: 't2', title: 'Send Proposal - Priya', type: 'Document', date: 'Tomorrow', time: '10.00 am', priority: 'Medium', priorityColor: '#ed9f32' },
  { id: 't3', title: 'Follow-up - Demo',      type: 'Meeting',  date: 'Feb 14',   time: '3.00 pm',  priority: 'Low',    priorityColor: '#056e2c' },
];

const NOTES = [
  { id: 'n1', tag: 'General', tagBg: '#f3e6ff', tagColor: '#7b27c9', text: 'Amit is interested in the enterprise plan. Needs a demo by next week.', author: 'Alexa (#S001)', time: 'Yesterday, 2:30 PM' },
  { id: 'n2', tag: 'Call',    tagBg: '#e6eeff', tagColor: '#074adb', text: 'Called on Feb 1st. He asked for the pricing sheet. Will follow up next Monday.', author: 'Alexa (#S001)', time: 'Feb 1, 10:15 AM' },
  { id: 'n3', tag: 'General', tagBg: '#f3e6ff', tagColor: '#7b27c9', text: 'Company expanding to 3 new cities. Budget approved for Q1. Good prospect.', author: 'Alexa (#S001)', time: 'Jan 29, 3:00 PM' },
];

const ACTIVITY_LOG = [
  { id: 'a1', title: 'Call completed', agent: 'Anjali R (S00001)', time: 'Feb 1, 2026, 10:00 AM',  dotColor: '#074adb' },
  { id: 'a2', title: 'Email Sent',     agent: 'Anjali R (S00001)', time: 'Jan 30, 2026, 9:00 AM',  dotColor: '#ed9f32' },
  { id: 'a3', title: 'Call completed', agent: 'Alexa M (S00002)',  time: 'Jan 28, 2026, 2:30 PM',  dotColor: '#074adb' },
];

const ASSIGNEES_OWNER = { id: 'L00001', name: 'You', initials: 'AM', bg: '#074adb' };

const ASSIGNEES_LIST = [
  { id: 'L00006', name: 'Zoonie', initials: 'ZO', bg: '#a610e1' },
  { id: 'L00002', name: 'Alex',   initials: 'AL', bg: '#074adb' },
  { id: 'L00003', name: 'Nihara', initials: 'NI', bg: '#2e7d32' },
];

const ATTACHMENTS = [
  { id: 'at1', name: 'Proposal.pdf' },
  { id: 'at2', name: 'Screenshot.png' },
];

const QUOTES_FILES = [
  { id: 'q1', name: 'Quotes.pdf' },
];

const CALL_LOGS = [
  { id: 'cl1', title: 'Outbound Call', agent: 'Anjali R', date: 'Feb 1, 2026',  time: '10:00 AM', duration: '5:30' },
  { id: 'cl2', title: 'Inbound Call',  agent: 'Alexa M',  date: 'Jan 28, 2026', time: '2:30 PM',  duration: '3:15' },
];

const TRANSCRIPT = [
  { id: 'tr1', timestamp: '00:15', speaker: 'Anjali', dialogue: 'Hello Mr. Amit, this is Anjali calling from Nexo CRM. How are you doing today?' },
  { id: 'tr2', timestamp: '00:32', speaker: 'Amit',   dialogue: 'Hi Anjali, yes I was expecting your call. I reviewed the brochure you sent.' },
  { id: 'tr3', timestamp: '01:05', speaker: 'Amit',   dialogue: 'Could you send me the proposal documents? I would like to share it with our team.' },
  { id: 'tr4', timestamp: '01:20', speaker: 'Anjali', dialogue: "Of course! I'll send them over right away to your registered email." },
  { id: 'tr5', timestamp: '01:48', speaker: 'Amit',   dialogue: "Great, I'll review and get back to you by end of the week." },
];

const SUMMARY_POINTS = [
  'Amit Patel confirmed interest in the enterprise CRM plan.',
  'Requested proposal documents to share with his team for review.',
  'Demo scheduled for next week at 11:00 AM.',
  'Budget approved for Q1; final decision expected by Feb 15, 2026.',
  'Follow-up call to be made on Feb 7, 2026.',
];

// ─────────────────────────────────────────────────────────────────────────────
// Helper Components
// ─────────────────────────────────────────────────────────────────────────────

function ActionCard({ title, type, date, time, priority, priorityColor }: ActionCardProps) {
  return (
    <div className="bg-white rounded-[12px]" style={{ padding: '16px', border: '1px solid #f0f0f0' }}>
      <div className="flex items-start gap-2">
        <div className="w-4 h-4 rounded-[2px] flex-shrink-0 mt-0.5" style={{ border: '2px solid #b0b5bd' }} />
        <div
          className="w-[29px] h-[30px] rounded-[4px] flex items-center justify-center flex-shrink-0"
          style={{ background: '#074adb' }}
        >
          <span style={{ fontSize: '9px', fontWeight: 700, color: '#fff' }}>12</span>
        </div>
        <div className="flex-1 flex items-start justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-[14px] font-bold" style={{ color: '#202124' }}>{title}</span>
            <span className="text-[14px]" style={{ color: '#201f1f' }}>{type}</span>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[12px]" style={{ color: '#535151' }}>{date}</span>
              <span className="text-[12px] font-medium" style={{ color: '#535151' }}>{time}</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1 flex-shrink-0">
            <span className="text-[12px]" style={{ color: '#000', fontWeight: 300 }}>{priority}</span>
            <div className="w-[10px] h-[10px] rounded-full" style={{ background: priorityColor }} />
          </div>
        </div>
      </div>
      <div className="mt-3 pt-2" style={{ borderTop: '1px solid #f4f4f4' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {['#074adb', '#2e7d32'].map((bg, i) => (
              <div
                key={i}
                className="w-[23px] h-[23px] rounded-full flex-shrink-0"
                style={{ background: bg, border: '2px solid #fff', marginLeft: i > 0 ? '-6px' : '0' }}
              />
            ))}
            <span className="text-[12px] ml-1" style={{ color: '#424141' }}>+2 more</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              className="w-[32px] h-[32px] rounded-[4px] flex items-center justify-center"
              style={{ background: '#f9fafb' }}
            >
              <Pencil size={13} style={{ color: '#4a5565' }} />
            </button>
            <button
              className="w-[32px] h-[32px] rounded-[4px] flex items-center justify-center"
              style={{ background: '#f9fafb' }}
            >
              <MoreHorizontal size={14} style={{ color: '#4a5565' }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FileCard({ name }: { name: string }) {
  return (
    <div className="rounded-[12px] overflow-hidden" style={{ border: '1px solid #f0f0f0' }}>
      <div className="flex items-center gap-2 px-3 py-2" style={{ background: '#f6f6f8' }}>
        <FileText size={14} style={{ color: '#4a5565' }} />
        <span className="text-[12px] font-medium truncate" style={{ color: '#202124' }}>{name}</span>
      </div>
      <div className="flex items-center justify-end gap-1.5 px-3 py-2 bg-white">
        <button
          className="w-[26px] h-[26px] rounded-[4px] flex items-center justify-center"
          style={{ background: '#f9fafb' }}
        >
          <Download size={12} style={{ color: '#4a5565' }} />
        </button>
        <button
          className="w-[26px] h-[26px] rounded-[4px] flex items-center justify-center"
          style={{ background: '#f9fafb' }}
        >
          <Trash2 size={12} style={{ color: '#e71111' }} />
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Page Component
// ─────────────────────────────────────────────────────────────────────────────

export default function LeadDetailPage() {
  const navigate = useNavigate();

  const [crmExpanded,     setCrmExpanded]     = useState(true);
  const [openSections,    setOpenSections]    = useState<string[]>([]);
  const [status,          setStatus]          = useState('Active');
  const [statusOpen,      setStatusOpen]      = useState(false);
  const [copiedField,     setCopiedField]     = useState<string | null>(null);
  const [callLogMenuId,   setCallLogMenuId]   = useState<string | null>(null);
  const [transcriptOpen,  setTranscriptOpen]  = useState(false);
  const [summaryOpen,     setSummaryOpen]     = useState(false);
  const [assigneeChecked, setAssigneeChecked] = useState<string[]>(['L00006', 'L00002', 'L00003']);
  const [moreMenuOpen,    setMoreMenuOpen]    = useState(false);
  const [editLeadOpen,    setEditLeadOpen]    = useState(false);
  const [editPriority,    setEditPriority]    = useState<'Low' | 'Medium' | 'High'>('High');
  const [editReminder,    setEditReminder]    = useState(false);

  function toggleSection(id: string) {
    setOpenSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  }

  function copyToClipboard(value: string, field: string) {
    navigator.clipboard.writeText(value).catch(() => {});
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  }

  function toggleAssignee(id: string) {
    setAssigneeChecked((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  }

  function renderSectionBody(id: string) {
    switch (id) {

      case 'followups':
        return (
          <div className="flex flex-col gap-3 pt-3">
            {FOLLOWUPS.map((f) => <ActionCard key={f.id} {...f} />)}
            <button className="flex items-center gap-1.5 mt-1">
              <Plus size={15} style={{ color: '#113999' }} />
              <span className="text-[13px] font-semibold" style={{ color: '#113999' }}>Add Follow-up</span>
            </button>
          </div>
        );

      case 'tasks':
        return (
          <div className="flex flex-col gap-3 pt-3">
            {TASKS.map((t) => <ActionCard key={t.id} {...t} />)}
            <button className="flex items-center gap-1.5 mt-1">
              <Plus size={15} style={{ color: '#113999' }} />
              <span className="text-[13px] font-semibold" style={{ color: '#113999' }}>Add Task</span>
            </button>
          </div>
        );

      case 'notes':
        return (
          <div className="flex flex-col gap-3 pt-3">
            {NOTES.map((note) => (
              <div
                key={note.id}
                className="bg-white rounded-[12px] flex flex-col gap-2"
                style={{ padding: '12px 14px', border: '1px solid #f0f0f0' }}
              >
                <div>
                  <span
                    className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                    style={{ background: note.tagBg, color: note.tagColor }}
                  >
                    {note.tag}
                  </span>
                </div>
                <p className="text-[13px]" style={{ color: '#363636' }}>{note.text}</p>
                <div className="flex items-center justify-between mt-1">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[12px] font-medium" style={{ color: '#202124' }}>{note.author}</span>
                    <span className="text-[11px]" style={{ color: '#848383' }}>{note.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      className="w-[28px] h-[28px] rounded-[4px] flex items-center justify-center"
                      style={{ background: '#f9fafb' }}
                    >
                      <Pencil size={12} style={{ color: '#4a5565' }} />
                    </button>
                    <button
                      className="w-[28px] h-[28px] rounded-[4px] flex items-center justify-center"
                      style={{ background: '#f9fafb' }}
                    >
                      <Trash2 size={12} style={{ color: '#e71111' }} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <button className="flex items-center gap-1.5 mt-1">
              <Plus size={15} style={{ color: '#113999' }} />
              <span className="text-[13px] font-semibold" style={{ color: '#113999' }}>Add Note</span>
            </button>
          </div>
        );

      case 'activitylog':
        return (
          <div className="flex flex-col pt-3">
            {ACTIVITY_LOG.map((item, idx) => (
              <div key={item.id} className="flex gap-3">
                <div className="flex flex-col items-center flex-shrink-0" style={{ width: '16px' }}>
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ background: item.dotColor, marginTop: '3px' }}
                  />
                  {idx < ACTIVITY_LOG.length - 1 && (
                    <div
                      className="flex-1 mt-1"
                      style={{ width: '2px', background: '#e8e9eb', minHeight: '32px' }}
                    />
                  )}
                </div>
                <div className="flex flex-col gap-0.5 pb-4">
                  <span className="text-[14px] font-bold" style={{ color: '#000000' }}>{item.title}</span>
                  <span className="text-[13px]" style={{ color: '#201f1f' }}>{item.agent}</span>
                  <span className="text-[12px]" style={{ color: '#848383' }}>{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        );

      case 'assignees':
        return (
          <div className="flex flex-col gap-4 pt-3">
            {/* Owner */}
            <div className="flex flex-col gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: '#848383' }}>Owner</span>
              <div className="flex items-center gap-2">
                <div
                  className="w-[28px] h-[28px] rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: ASSIGNEES_OWNER.bg }}
                >
                  <span style={{ fontSize: '10px', fontWeight: 700, color: '#fff' }}>{ASSIGNEES_OWNER.initials}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[13px] font-medium" style={{ color: '#202124' }}>{ASSIGNEES_OWNER.name}</span>
                  <span className="text-[11px]" style={{ color: '#848383' }}>{ASSIGNEES_OWNER.id}</span>
                </div>
                <button
                  className="ml-auto w-[23px] h-[23px] rounded-[3px] flex items-center justify-center"
                  style={{ background: '#ebf0f4' }}
                >
                  <X size={11} style={{ color: '#4a5565' }} />
                </button>
              </div>
            </div>

            {/* Assign To */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: '#848383' }}>Assign To</span>
                <button>
                  <span className="text-[12px] font-semibold" style={{ color: '#113999' }}>+ Assignees</span>
                </button>
              </div>
              {ASSIGNEES_LIST.map((a) => (
                <div key={a.id} className="flex items-center gap-2">
                  <button
                    className="w-3 h-3 rounded-[2px] flex items-center justify-center flex-shrink-0"
                    style={{
                      background: assigneeChecked.includes(a.id) ? '#152856' : 'transparent',
                      border: assigneeChecked.includes(a.id) ? 'none' : '1.5px solid #b0b5bd',
                    }}
                    onClick={() => toggleAssignee(a.id)}
                  >
                    {assigneeChecked.includes(a.id) && (
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                        <path d="M1 3L3 5L7 1" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                  <div
                    className="w-[28px] h-[28px] rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: a.bg }}
                  >
                    <span style={{ fontSize: '10px', fontWeight: 700, color: '#fff' }}>{a.initials}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[13px] font-medium" style={{ color: '#202124' }}>{a.name}</span>
                    <span className="text-[11px]" style={{ color: '#848383' }}>{a.id}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'attachments':
        return (
          <div className="flex flex-col gap-3 pt-3">
            <div className="flex items-center justify-end">
              <button>
                <span className="text-[12px] font-semibold" style={{ color: '#113999' }}>+ Attachments</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {ATTACHMENTS.map((f) => <FileCard key={f.id} name={f.name} />)}
            </div>
          </div>
        );

      case 'quotes':
        return (
          <div className="flex flex-col gap-3 pt-3">
            <div className="flex items-center justify-end">
              <button>
                <span className="text-[12px] font-semibold" style={{ color: '#113999' }}>+ Quotes</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {QUOTES_FILES.map((f) => <FileCard key={f.id} name={f.name} />)}
            </div>
          </div>
        );

      case 'calllogs':
        return (
          <div className="flex flex-col gap-2 pt-3">
            {CALL_LOGS.map((log) => (
              <div
                key={log.id}
                className="bg-white rounded-[8px] flex items-center justify-between"
                style={{ padding: '10px 12px', border: '1px solid #f0f0f0' }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: '#f0f5ff' }}
                  >
                    <Phone size={13} style={{ color: '#074adb' }} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[13px] font-semibold" style={{ color: '#202124' }}>{log.title}</span>
                    <span className="text-[11px]" style={{ color: '#848383' }}>{log.agent} · {log.date} {log.time}</span>
                    <span className="text-[11px]" style={{ color: '#535151' }}>Duration: {log.duration}</span>
                  </div>
                </div>
                <div className="relative">
                  <button
                    className="w-[28px] h-[28px] rounded-[4px] flex items-center justify-center"
                    style={{ background: '#f9fafb' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCallLogMenuId(callLogMenuId === log.id ? null : log.id);
                    }}
                  >
                    <MoreHorizontal size={13} style={{ color: '#4a5565' }} />
                  </button>
                  {callLogMenuId === log.id && (
                    <div
                      className="absolute right-0 top-full mt-1 bg-white rounded-[4px] py-1 z-20"
                      style={{ border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '155px' }}
                    >
                      <button
                        className="flex items-center gap-2 w-full px-3 h-[36px] text-left hover:bg-gray-50 transition-colors"
                        onClick={(e) => { e.stopPropagation(); setSummaryOpen(true); setCallLogMenuId(null); }}
                      >
                        <FileText size={13} style={{ color: '#4a5565' }} />
                        <span className="text-[13px]" style={{ color: '#202124' }}>View Summary</span>
                      </button>
                      <button
                        className="flex items-center gap-2 w-full px-3 h-[36px] text-left hover:bg-gray-50 transition-colors"
                        onClick={(e) => { e.stopPropagation(); setTranscriptOpen(true); setCallLogMenuId(null); }}
                      >
                        <Eye size={13} style={{ color: '#4a5565' }} />
                        <span className="text-[13px]" style={{ color: '#202124' }}>View Transcript</span>
                      </button>
                      <button
                        className="flex items-center gap-2 w-full px-3 h-[36px] text-left hover:bg-gray-50 transition-colors"
                        onClick={(e) => { e.stopPropagation(); setCallLogMenuId(null); }}
                      >
                        <Trash2 size={13} style={{ color: '#e71111' }} />
                        <span className="text-[13px]" style={{ color: '#e71111' }}>Delete</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  }

  return (
    <div
      className="flex h-screen overflow-hidden bg-white"
      onClick={() => { setCallLogMenuId(null); setStatusOpen(false); setMoreMenuOpen(false); }}
    >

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
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-1 text-[12px]" style={{ color: '#7c7c7c' }}>
              <span>CRM</span>
              <span>/</span>
              <button className="hover:underline" style={{ color: '#7c7c7c' }} onClick={() => navigate('/crm/leads')}>
                Leads
              </button>
              <span>/</span>
              <span>#Ld-001</span>
            </div>
            <span className="text-[20px] font-extrabold" style={{ color: '#0f0f0f' }}>Leads</span>
          </div>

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

        {/* ═══════════════════════════════════ CONTENT ═══════════════════════════════════ */}
        <div
          className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4"
          style={{ background: '#f8fafc' }}
        >

          {/* ── LEAD HEADER CARD ── */}
          <div className="bg-white rounded-[12px] flex-shrink-0" style={{ padding: '20px' }}>
            <div className="flex items-start justify-between">

              {/* Left: Avatar + Name + Assignees */}
              <div className="flex items-start gap-3">
                <div
                  className="w-[53px] h-[54px] rounded-[8px] flex flex-col items-center justify-center flex-shrink-0"
                  style={{ background: '#074adb' }}
                >
                  <span className="font-bold leading-none" style={{ fontSize: '22px', color: '#ffffff' }}>AS</span>
                  <span className="font-bold leading-none mt-0.5" style={{ fontSize: '16px', color: '#ffffff' }}>12</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[16px] font-bold" style={{ color: '#000000' }}>
                      Amit Patel{' '}
                      <span style={{ color: '#535151', fontWeight: 400 }}>(#Ld-001)</span>
                    </span>
                    <span className="text-[14px]" style={{ color: '#201f1f' }}>StartupHub, Trivandrum</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center">
                      {[{ bg: '#074adb', init: 'S' }, { bg: '#2e7d32', init: 'R' }, { bg: '#6a1b9a', init: 'M' }].map((a, i) => (
                        <div
                          key={i}
                          className="w-[29px] h-[29px] rounded-full flex items-center justify-center"
                          style={{
                            background: a.bg,
                            border: '2px solid #ffffff',
                            marginLeft: i > 0 ? '-8px' : '0',
                            fontSize: '10px',
                            fontWeight: 700,
                            color: '#ffffff',
                          }}
                        >
                          {a.init}
                        </div>
                      ))}
                    </div>
                    <span className="text-[12px]" style={{ color: '#424141' }}>+2 more</span>
                  </div>
                </div>
              </div>

              {/* Middle: Lead Score + Recommended Action */}
              <div className="flex flex-col gap-2" style={{ width: '348px' }}>
                <div
                  className="flex items-center gap-2 rounded-[10px]"
                  style={{ background: '#f1ebf7', width: '145px', padding: '7px 12px' }}
                >
                  <span className="text-[14px] font-semibold" style={{ color: '#201e1e' }}>Lead Score :</span>
                  <div
                    className="w-[28px] h-[28px] flex items-center justify-center rounded-[5px] flex-shrink-0"
                    style={{ background: '#57077f' }}
                  >
                    <span className="text-[15px] font-semibold" style={{ color: '#e4e7ef' }}>60</span>
                  </div>
                </div>
                <div className="flex items-start gap-1.5">
                  <Zap size={14} style={{ color: '#5d1b8c', flexShrink: 0, marginTop: '2px' }} />
                  <span className="text-[12px]" style={{ color: '#5d1b8c' }}>
                    Recommended action: Schedule a call within 24 hours to improve conversion chances.
                  </span>
                </div>
              </div>

              {/* Right: Call + Status + More */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <button
                    className="flex items-center gap-2 h-[40px] px-4 rounded-[8px]"
                    style={{ background: '#152856' }}
                  >
                    <Phone size={18} style={{ color: '#ffffff' }} />
                    <span className="text-[14px] font-semibold" style={{ color: '#ffffff' }}>Call</span>
                  </button>
                  <button
                    className="w-[40px] h-[40px] flex items-center justify-center rounded-[8px]"
                    style={{ background: '#eff7ff' }}
                  >
                    <MessageCircle size={18} style={{ color: '#152856' }} />
                  </button>
                </div>

                <div className="flex items-center gap-1.5 relative">
                  <div
                    className="flex items-center gap-1.5 h-[27px] px-3 rounded-[8px] bg-white"
                    style={{ border: '1px solid #e2e8f0' }}
                  >
                    <div
                      className="w-[10px] h-[10px] rounded-full flex-shrink-0"
                      style={{ background: STATUS_DOT[status] ?? '#b9b9ba' }}
                    />
                    <span className="text-[14px]" style={{ color: '#202124' }}>{status}</span>
                  </div>
                  <button
                    className="w-[23px] h-[23px] flex items-center justify-center rounded-[3px]"
                    style={{ background: '#ebf0f4' }}
                    onClick={(e) => { e.stopPropagation(); setStatusOpen(!statusOpen); }}
                  >
                    <ChevronDown
                      size={12}
                      style={{
                        color: '#4a5565',
                        transform: statusOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s',
                      }}
                    />
                  </button>
                  <div className="relative">
                    <button
                      className="w-[27px] h-[27px] flex items-center justify-center rounded-[3px]"
                      style={{ background: '#f9fafb' }}
                      onClick={(e) => { e.stopPropagation(); setMoreMenuOpen(!moreMenuOpen); }}
                    >
                      <MoreHorizontal size={14} style={{ color: '#4a5565' }} />
                    </button>
                    {moreMenuOpen && (
                      <div
                        className="absolute right-0 top-full mt-1 bg-white rounded-[4px] py-1 z-20"
                        style={{ border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '155px' }}
                      >
                        <button
                          className="flex items-center gap-2 w-full px-3 h-[36px] text-left hover:bg-gray-50 transition-colors"
                          onClick={(e) => { e.stopPropagation(); setEditLeadOpen(true); setMoreMenuOpen(false); }}
                        >
                          <Pencil size={13} style={{ color: '#4a5565' }} />
                          <span className="text-[13px]" style={{ color: '#202124' }}>Edit Lead</span>
                        </button>
                        <button
                          className="flex items-center gap-2 w-full px-3 h-[36px] text-left hover:bg-gray-50 transition-colors"
                          onClick={(e) => { e.stopPropagation(); setMoreMenuOpen(false); }}
                        >
                          <Trash2 size={13} style={{ color: '#e71111' }} />
                          <span className="text-[13px]" style={{ color: '#e71111' }}>Delete</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {statusOpen && (
                    <div
                      className="absolute top-full left-0 mt-1 bg-white rounded-[8px] py-1 z-10"
                      style={{ border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', minWidth: '130px' }}
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          className="flex items-center gap-2 w-full px-3 h-[34px] text-left hover:bg-gray-50 transition-colors"
                          onClick={(e) => { e.stopPropagation(); setStatus(opt); setStatusOpen(false); }}
                        >
                          <div className="w-[8px] h-[8px] rounded-full flex-shrink-0" style={{ background: STATUS_DOT[opt] }} />
                          <span className="text-[13px]" style={{ color: '#202124' }}>{opt}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ── BODY ROW ── */}
          <div className="flex gap-4 flex-1">

            {/* ── LEFT: Lead Details Panel ── */}
            <div
              className="bg-white rounded-[12px] flex-shrink-0"
              style={{ width: '684px', padding: '40px' }}
            >
              <div className="flex items-center gap-2 mb-6">
                <User size={20} style={{ color: '#4a5565' }} />
                <span className="text-[16px] font-bold" style={{ color: '#000000' }}>Lead details</span>
              </div>

              <div className="flex flex-col gap-5">
                <div className="flex gap-16">
                  <div className="flex flex-col gap-0.5 min-w-[120px]">
                    <span className="text-[12px]" style={{ color: '#848383' }}>Full Name</span>
                    <span className="text-[14px] font-medium" style={{ color: '#202124' }}>Amit Patel</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[12px]" style={{ color: '#848383' }}>Created On</span>
                    <span className="text-[14px] font-medium" style={{ color: '#202124' }}>13/11/2025</span>
                  </div>
                </div>

                <div className="flex gap-16">
                  <div className="flex flex-col gap-0.5 min-w-[120px]">
                    <span className="text-[12px]" style={{ color: '#848383' }}>Company Name</span>
                    <span className="text-[14px] font-medium" style={{ color: '#202124' }}>StartupHub</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[12px]" style={{ color: '#848383' }}>Location</span>
                    <span className="text-[14px] font-medium" style={{ color: '#202124' }}>Kochi, Kerala</span>
                  </div>
                </div>

                <div className="flex gap-16">
                  <div className="flex flex-col gap-0.5 min-w-[120px]">
                    <span className="text-[12px]" style={{ color: '#848383' }}>Product Interested</span>
                    <span className="text-[14px] font-medium" style={{ color: '#202124' }}>CRM Software</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[12px]" style={{ color: '#848383' }}>Quantity</span>
                    <span className="text-[14px] font-medium" style={{ color: '#202124' }}>1</span>
                  </div>
                </div>

                <div className="flex gap-16">
                  <div className="flex flex-col gap-0.5 min-w-[120px]">
                    <span className="text-[12px]" style={{ color: '#848383' }}>Lead Source</span>
                    <span className="text-[14px] font-medium" style={{ color: '#202124' }}>CRM Software</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[12px]" style={{ color: '#848383' }}>Lead Owner</span>
                    <span className="text-[14px] font-medium" style={{ color: '#202124' }}>Mirza</span>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid #f0f0f0' }} />

                <div className="flex gap-16">
                  <div className="flex flex-col gap-0.5 min-w-[200px]">
                    <span className="text-[12px]" style={{ color: '#848383' }}>Email Address</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[14px] font-medium" style={{ color: '#202124' }}>amit@startuphub.com</span>
                      <button onClick={() => copyToClipboard('amit@startuphub.com', 'email')} className="flex-shrink-0">
                        <Copy size={14} style={{ color: copiedField === 'email' ? '#00113b' : '#b0b5bd' }} />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[12px]" style={{ color: '#848383' }}>Phone Number</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[14px] font-medium" style={{ color: '#202124' }}>+91 9898787678</span>
                      <button onClick={() => copyToClipboard('+91 9898787678', 'phone')} className="flex-shrink-0">
                        <Copy size={14} style={{ color: copiedField === 'phone' ? '#00113b' : '#b0b5bd' }} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex gap-16">
                  <div className="flex flex-col gap-0.5 min-w-[200px]">
                    <span className="text-[12px]" style={{ color: '#848383' }}>Whatsapp Number</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[14px] font-medium" style={{ color: '#202124' }}>+91 9898787678</span>
                      <button onClick={() => copyToClipboard('+91 9898787678', 'whatsapp')} className="flex-shrink-0">
                        <Copy size={14} style={{ color: copiedField === 'whatsapp' ? '#00113b' : '#b0b5bd' }} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── RIGHT: Accordion Sections ── */}
            <div className="flex flex-col gap-2" style={{ width: '448px' }}>
              {ACCORDION_SECTIONS.map(({ id, label, Icon }) => {
                const isOpen = openSections.includes(id);
                return (
                  <div key={id} className="bg-white rounded-[8px] overflow-hidden">
                    <div className="flex items-center justify-between px-4 h-[56px]">
                      <div className="flex items-center gap-2">
                        <Icon size={18} style={{ color: '#4a5565' }} />
                        <span className="text-[14px] font-semibold" style={{ color: '#000000' }}>{label}</span>
                      </div>
                      <button
                        className="w-[23px] h-[23px] flex items-center justify-center rounded-[3px] flex-shrink-0"
                        style={{ background: '#ebf0f4' }}
                        onClick={(e) => { e.stopPropagation(); toggleSection(id); }}
                      >
                        <ChevronDown
                          size={12}
                          style={{
                            color: '#4a5565',
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s',
                          }}
                        />
                      </button>
                    </div>

                    {isOpen && (
                      <div className="px-4 pb-4" style={{ borderTop: '1px solid #f0f0f0' }}>
                        {renderSectionBody(id)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════ TRANSCRIPT MODAL ═══════════════════════════════════ */}
      {transcriptOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setTranscriptOpen(false)}
        >
          <div
            className="bg-white rounded-[20px] flex flex-col"
            style={{ width: '659px', maxHeight: '482px', padding: '32px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-[18px] font-extrabold" style={{ color: '#000000' }}>Transcript</span>
              <button onClick={() => setTranscriptOpen(false)}>
                <X size={20} style={{ color: '#4a5565' }} />
              </button>
            </div>
            <div className="flex flex-col gap-4 overflow-y-auto flex-1">
              {TRANSCRIPT.map((line) => (
                <div key={line.id} className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px]" style={{ color: '#4a5565' }}>{line.timestamp}</span>
                    <span className="text-[14px] font-semibold" style={{ color: '#152856' }}>{line.speaker}</span>
                  </div>
                  <p className="text-[14px]" style={{ color: '#202124' }}>{line.dialogue}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-end gap-3 mt-6">
              <button
                className="h-[40px] px-6 rounded-[8px] text-[14px] font-medium"
                style={{ background: '#f3f4f6', color: '#202124' }}
                onClick={() => setTranscriptOpen(false)}
              >
                Cancel
              </button>
              <button
                className="h-[40px] px-6 rounded-[8px] flex items-center gap-2 text-[14px] font-medium"
                style={{ background: '#152856', color: '#ffffff' }}
              >
                <Download size={16} style={{ color: '#ffffff' }} />
                Download
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════ SUMMARY MODAL ═══════════════════════════════════ */}
      {summaryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setSummaryOpen(false)}
        >
          <div
            className="bg-white rounded-[20px] flex flex-col"
            style={{ width: '659px', maxHeight: '482px', padding: '32px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-[18px] font-extrabold" style={{ color: '#000000' }}>Call Summary</span>
              <button onClick={() => setSummaryOpen(false)}>
                <X size={20} style={{ color: '#4a5565' }} />
              </button>
            </div>
            <div className="flex flex-col gap-3 overflow-y-auto flex-1">
              {SUMMARY_POINTS.map((point, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2"
                    style={{ background: '#152856' }}
                  />
                  <p className="text-[14px]" style={{ color: '#202124' }}>{point}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-end gap-3 mt-6">
              <button
                className="h-[40px] px-6 rounded-[8px] text-[14px] font-medium"
                style={{ background: '#f3f4f6', color: '#202124' }}
                onClick={() => setSummaryOpen(false)}
              >
                Cancel
              </button>
              <button
                className="h-[40px] px-6 rounded-[8px] flex items-center gap-2 text-[14px] font-medium"
                style={{ background: '#152856', color: '#ffffff' }}
              >
                <Download size={16} style={{ color: '#ffffff' }} />
                Download
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════════════ EDIT LEAD MODAL ═══════════════════════════════════ */}
      {editLeadOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setEditLeadOpen(false)}
        >
          <div
            className="bg-white rounded-[12px] flex flex-col"
            style={{ width: '781px', maxHeight: '90vh' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar" style={{ padding: '40px 40px 24px' }}>

              {/* Header */}
              <div className="flex items-center justify-between mb-1">
                <span className="text-[18px] font-bold" style={{ color: '#000000' }}>Edit Lead</span>
                <button
                  className="w-[32px] h-[32px] rounded-full flex items-center justify-center bg-white hover:bg-gray-50 transition-colors"
                  onClick={() => setEditLeadOpen(false)}
                >
                  <X size={16} style={{ color: '#4a5565' }} />
                </button>
              </div>
              <div className="mb-6" style={{ borderBottom: '1px solid #e2e8f0' }} />

              {/* ── LEAD INFO ── */}
              <span className="text-[14px] font-semibold" style={{ color: '#202124' }}>Lead Info</span>
              <div className="flex flex-col gap-4 mt-3">

                {/* Row 1: Full Name + Phone Number */}
                <div className="flex gap-6">
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Full Name</span>
                    <input
                      type="text"
                      placeholder="Enter lead name"
                      className="h-[40px] rounded-[8px] px-4 text-[12px] outline-none"
                      style={{ border: '1px solid #e2e8f0', color: '#202124' }}
                    />
                  </div>
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Phone Number</span>
                    <div className="flex gap-1.5">
                      <div
                        className="h-[40px] rounded-[8px] px-3 flex items-center justify-center flex-shrink-0"
                        style={{ border: '1px solid #e2e8f0' }}
                      >
                        <span className="text-[12px] font-semibold" style={{ color: '#202124' }}>+91</span>
                      </div>
                      <input
                        type="text"
                        placeholder="Enter phone number"
                        className="h-[40px] rounded-[8px] px-4 text-[12px] outline-none flex-1"
                        style={{ border: '1px solid #e2e8f0', color: '#202124' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2: Email + Status */}
                <div className="flex gap-6">
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Email</span>
                    <input
                      type="email"
                      placeholder="Enter email"
                      className="h-[40px] rounded-[8px] px-4 text-[12px] outline-none"
                      style={{ border: '1px solid #e2e8f0', color: '#202124' }}
                    />
                  </div>
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Status</span>
                    <div
                      className="h-[40px] rounded-[8px] px-4 flex items-center justify-between cursor-pointer"
                      style={{ border: '1px solid #e2e8f0' }}
                    >
                      <span className="text-[12px]" style={{ color: '#202124' }}>Select Status</span>
                      <div
                        className="w-[32px] h-[32px] rounded-[3px] flex items-center justify-center"
                        style={{ background: '#efefef' }}
                      >
                        <ChevronDown size={14} style={{ color: '#4a5565' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 3: Company Name + Location */}
                <div className="flex gap-6">
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Company Name</span>
                    <input
                      type="text"
                      placeholder="Enter company name"
                      className="h-[40px] rounded-[8px] px-4 text-[12px] outline-none"
                      style={{ border: '1px solid #e2e8f0', color: '#202124' }}
                    />
                  </div>
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Location</span>
                    <input
                      type="text"
                      placeholder="Enter location"
                      className="h-[40px] rounded-[8px] px-4 text-[12px] outline-none"
                      style={{ border: '1px solid #e2e8f0', color: '#202124' }}
                    />
                  </div>
                </div>

                {/* Row 4: Lead Source + Lead Owner & Assignees */}
                <div className="flex gap-6">
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Lead Source</span>
                    <div
                      className="h-[40px] rounded-[8px] px-4 flex items-center justify-between cursor-pointer"
                      style={{ border: '1px solid #e2e8f0' }}
                    >
                      <span className="text-[12px]" style={{ color: '#202124' }}>Select Lead Source</span>
                      <div
                        className="w-[32px] h-[32px] rounded-[3px] flex items-center justify-center"
                        style={{ background: '#efefef' }}
                      >
                        <ChevronDown size={14} style={{ color: '#4a5565' }} />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Lead Owner & Assignees</span>
                    <div
                      className="h-[40px] rounded-[8px] px-4 flex items-center justify-between cursor-pointer"
                      style={{ border: '1px solid #e2e8f0' }}
                    >
                      <span className="text-[12px]" style={{ color: '#202124' }}>Select Assignees</span>
                      <div
                        className="w-[32px] h-[32px] rounded-[3px] flex items-center justify-center"
                        style={{ background: '#efefef' }}
                      >
                        <ChevronDown size={14} style={{ color: '#4a5565' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 5: Industry (half width) */}
                <div className="flex gap-6">
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Industry</span>
                    <div
                      className="h-[40px] rounded-[8px] px-4 flex items-center justify-between cursor-pointer"
                      style={{ border: '1px solid #e2e8f0' }}
                    >
                      <span className="text-[12px]" style={{ color: '#202124' }}>Select Industry</span>
                      <div
                        className="w-[32px] h-[32px] rounded-[3px] flex items-center justify-center"
                        style={{ background: '#efefef' }}
                      >
                        <ChevronDown size={14} style={{ color: '#4a5565' }} />
                      </div>
                    </div>
                  </div>
                  <div className="flex-1" />
                </div>
              </div>

              {/* Divider */}
              <div className="my-6" style={{ borderBottom: '1px solid #e2e8f0' }} />

              {/* ── PRODUCT INFO ── */}
              <span className="text-[14px] font-semibold" style={{ color: '#202124' }}>Product Info</span>
              <div className="flex flex-col gap-4 mt-3">

                {/* Row 1: Product Interested + Product Quantity */}
                <div className="flex gap-6">
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Product Interested</span>
                    <input
                      type="text"
                      placeholder="Enter product interested"
                      className="h-[40px] rounded-[8px] px-4 text-[12px] outline-none"
                      style={{ border: '1px solid #e2e8f0', color: '#202124' }}
                    />
                  </div>
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Product Quantity</span>
                    <input
                      type="text"
                      placeholder="Enter product quantity"
                      className="h-[40px] rounded-[8px] px-4 text-[12px] outline-none"
                      style={{ border: '1px solid #e2e8f0', color: '#202124' }}
                    />
                  </div>
                </div>

                {/* Row 2: Lead Purpose + Expected Revenue */}
                <div className="flex gap-6">
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Lead Purpose</span>
                    <input
                      type="text"
                      placeholder="Enter lead purpose"
                      className="h-[40px] rounded-[8px] px-4 text-[12px] outline-none"
                      style={{ border: '1px solid #e2e8f0', color: '#202124' }}
                    />
                  </div>
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Expected Revenue</span>
                    <div
                      className="h-[40px] rounded-[8px] px-4 flex items-center justify-between cursor-pointer"
                      style={{ border: '1px solid #e2e8f0' }}
                    >
                      <span className="text-[12px]" style={{ color: '#202124' }}>Select Status</span>
                      <div
                        className="w-[32px] h-[32px] rounded-[3px] flex items-center justify-center"
                        style={{ background: '#efefef' }}
                      >
                        <ChevronDown size={14} style={{ color: '#4a5565' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="my-6" style={{ borderBottom: '1px solid #e2e8f0' }} />

              {/* ── PRIORITY ── */}
              <span className="text-[14px] font-semibold" style={{ color: '#202124' }}>Priority</span>
              <div className="mt-3">
                <div
                  className="flex rounded-[8px] overflow-hidden"
                  style={{ border: '1px solid #e2e8f0', height: '48px' }}
                >
                  {(['Low', 'Medium', 'High'] as const).map((level) => (
                    <button
                      key={level}
                      className="flex-1 flex items-center justify-center text-[16px] font-medium transition-colors"
                      style={{
                        background: editPriority === level
                          ? level === 'High' ? '#ffefef' : level === 'Medium' ? '#fff8ed' : '#f0f5ff'
                          : '#ffffff',
                        color: editPriority === level
                          ? level === 'High' ? '#ce0606' : level === 'Medium' ? '#ed9f32' : '#074adb'
                          : '#202124',
                        borderRight: level !== 'High' ? '1px solid #e2e8f0' : 'none',
                      }}
                      onClick={() => setEditPriority(level)}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="my-6" style={{ borderBottom: '1px solid #e2e8f0' }} />

              {/* ── FOLLOW-UP ── */}
              <span className="text-[14px] font-semibold" style={{ color: '#202124' }}>Follow - up</span>
              <div className="flex flex-col gap-4 mt-3">

                {/* Row 1: Select Date + Select Time */}
                <div className="flex gap-6">
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Select Date</span>
                    <div
                      className="h-[40px] rounded-[8px] px-4 flex items-center justify-between cursor-pointer"
                      style={{ border: '1px solid #e2e8f0' }}
                    >
                      <span className="text-[12px]" style={{ color: '#202124' }}>Select Date</span>
                      <div
                        className="w-[32px] h-[32px] rounded-[3px] flex items-center justify-center"
                        style={{ background: '#efefef' }}
                      >
                        <Calendar size={16} style={{ color: '#4a5565' }} />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 flex-1">
                    <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Select Time</span>
                    <div
                      className="h-[40px] rounded-[8px] px-4 flex items-center justify-between cursor-pointer"
                      style={{ border: '1px solid #e2e8f0' }}
                    >
                      <span className="text-[12px]" style={{ color: '#202124' }}>Select Time</span>
                      <div
                        className="w-[32px] h-[32px] rounded-[3px] flex items-center justify-center"
                        style={{ background: '#efefef' }}
                      >
                        <Clock size={16} style={{ color: '#4a5565' }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 2: Reminder (full width with toggle) */}
                <div className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Reminder</span>
                  <div
                    className="h-[40px] rounded-[8px] px-4 flex items-center justify-between"
                    style={{ border: '1px solid #e2e8f0' }}
                  >
                    <span className="text-[12px]" style={{ color: '#202124' }}>Enable Reminder</span>
                    <button
                      className="relative flex-shrink-0"
                      style={{ width: '26px', height: '13px' }}
                      onClick={() => setEditReminder(!editReminder)}
                    >
                      <div
                        className="w-full h-full rounded-[42px] transition-colors"
                        style={{ background: editReminder ? '#152856' : '#818fa5' }}
                      />
                      <div
                        className="absolute top-[1px] rounded-full transition-all"
                        style={{
                          width: '11px',
                          height: '11px',
                          background: editReminder ? '#ffffff' : '#dfdfdf',
                          left: editReminder ? '14px' : '1px',
                        }}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="my-6" style={{ borderBottom: '1px solid #e2e8f0' }} />

              {/* ── NOTES ── */}
              <span className="text-[14px] font-semibold" style={{ color: '#202124' }}>Notes</span>
              <div className="mt-3">
                <div className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold" style={{ color: '#4a5565' }}>Lead Note</span>
                  <textarea
                    placeholder="Enter notes"
                    className="rounded-[8px] px-4 py-3 text-[12px] outline-none resize-none"
                    style={{ border: '1px solid #e2e8f0', color: '#202124', minHeight: '76px' }}
                  />
                </div>
              </div>

              {/* Divider */}
              <div className="my-6" style={{ borderBottom: '1px solid #e2e8f0' }} />

              {/* ── ATTACHMENTS ── */}
              <span className="text-[14px] font-semibold" style={{ color: '#202124' }}>Attachments</span>
              <div className="mt-3">
                <div
                  className="rounded-[7px] flex flex-col items-center justify-center py-5"
                  style={{ border: '1.5px dashed #d0d5dd' }}
                >
                  <Upload size={23} style={{ color: '#9aa0a6', marginBottom: '8px' }} />
                  <span className="text-[12px] font-medium" style={{ color: '#0f0f0f' }}>
                    Choose a file or drag & drop it here
                  </span>
                  <span className="text-[12px] font-medium mt-1" style={{ color: '#9aa0a6' }}>
                    jpeg, jpg, png and PDF formats, up to 50MB
                  </span>
                  <button
                    className="mt-3 rounded-[6px] px-3 py-1.5"
                    style={{ border: '1px solid #d0d5dd' }}
                  >
                    <span className="text-[12px] font-semibold" style={{ color: '#152856' }}>Browse File</span>
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div className="my-6" style={{ borderBottom: '1px solid #e2e8f0' }} />

              {/* ── QUOTES ── */}
              <span className="text-[14px] font-semibold" style={{ color: '#202124' }}>Quotes</span>
              <div className="mt-3">
                <div
                  className="rounded-[7px] flex flex-col items-center justify-center py-5"
                  style={{ border: '1.5px dashed #d0d5dd' }}
                >
                  <Upload size={23} style={{ color: '#9aa0a6', marginBottom: '8px' }} />
                  <span className="text-[12px] font-medium" style={{ color: '#0f0f0f' }}>
                    Choose a file or drag & drop it here
                  </span>
                  <span className="text-[12px] font-medium mt-1" style={{ color: '#9aa0a6' }}>
                    jpeg, jpg, png and PDF formats, up to 50MB
                  </span>
                  <button
                    className="mt-3 rounded-[6px] px-3 py-1.5"
                    style={{ border: '1px solid #d0d5dd' }}
                  >
                    <span className="text-[12px] font-semibold" style={{ color: '#152856' }}>Browse File</span>
                  </button>
                </div>
              </div>
            </div>

            {/* ── STICKY FOOTER ── */}
            <div
              className="flex items-center justify-end gap-3 flex-shrink-0"
              style={{ padding: '14px 40px', borderTop: '1px solid #e2e8f0' }}
            >
              <button
                className="h-[40px] px-6 rounded-[4px] text-[14px] font-medium"
                style={{ background: '#f3f4f6', color: '#364153' }}
                onClick={() => setEditLeadOpen(false)}
              >
                Cancel
              </button>
              <button
                className="h-[40px] px-6 rounded-[4px] text-[14px] font-medium"
                style={{ background: '#152856', color: '#ffffff' }}
                onClick={() => setEditLeadOpen(false)}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

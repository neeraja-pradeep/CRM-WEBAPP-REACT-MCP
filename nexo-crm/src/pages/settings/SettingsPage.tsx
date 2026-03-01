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
  Shield,
  FileText,
  CreditCard,
  Lock,
  Database,
  GripVertical,
  Plus,
  Info,
  Eye,
  Building2,
  Linkedin,
  Facebook,
  Instagram,
  Phone,
  Mail,
  Clock,
  Upload,
} from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// Interfaces
// ─────────────────────────────────────────────────────────────────────────────

interface SettingsNavItem {
  id:    string;
  label: string;
  Icon:  typeof Settings;
}

interface CrmAccordionItem {
  id:    string;
  label: string;
}

interface StageItem {
  name:   string;
  color:  string;
  hex:    string;
  active: boolean;
}

interface TypeItem {
  name:   string;
  active: boolean;
}

interface RuleItem {
  label:   string;
  active:  boolean;
  hasInfo?: boolean;
}

interface CardField {
  name:   string;
  active: boolean;
}

interface SocialMediaItem {
  icon:  'linkedin' | 'facebook' | 'instagram';
  label: string;
  url:   string;
}

interface ServiceZone {
  name:     string;
  label:    string;
  color:    string;
  counties: string;
  radius:   string;
  type:     string;
}

interface ContactItem {
  initials: string;
  name:     string;
  badge:    string;
  role:     string;
  email:    string;
  phone:    string;
}

interface LegalDocument {
  type:   string;
  file:   string;
  size:   string;
  status: string;
}

interface PolicyItem {
  name:        string;
  lastUpdated: string;
  version:     string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Placeholder Data
// ─────────────────────────────────────────────────────────────────────────────

const SETTINGS_NAV: SettingsNavItem[] = [
  { id: 'general',       label: 'General Settings',        Icon: Settings    },
  { id: 'organization',  label: 'Organization Information', Icon: Building2  },
  { id: 'roles',         label: 'Roles & Access',          Icon: Shield      },
  { id: 'crm',           label: 'CRM Settings',            Icon: Users       },
  { id: 'pmo',           label: 'PMO Settings',            Icon: Briefcase   },
  { id: 'quotes',        label: 'Quotes Settings',         Icon: FileText    },
  { id: 'notifications', label: 'Notifications Settings',  Icon: Bell        },
  { id: 'billing',       label: 'Billing & Subscriptions', Icon: CreditCard  },
  { id: 'security',      label: 'Security Settings',       Icon: Lock        },
  { id: 'data',          label: 'Data & System',           Icon: Database    },
];

const CRM_ACCORDION_ITEMS: CrmAccordionItem[] = [
  { id: 'leads',     label: 'Leads Management'      },
  { id: 'tasks',     label: 'Task Management'        },
  { id: 'followups', label: 'Follow-ups Management' },
];

const ORG_ACCORDION_ITEMS: CrmAccordionItem[] = [
  { id: 'company',   label: 'Company Profile'                  },
  { id: 'territory', label: 'Territory & Service Area'         },
  { id: 'branding',  label: 'Branding & Logo'                  },
  { id: 'contacts',  label: 'Business Contacts & Preferences'  },
  { id: 'legal',     label: 'Legal & Compliance'               },
  { id: 'financial', label: 'Financial & Tax'                   },
];

// ── Leads Management Data ──

const LEAD_STAGES: StageItem[] = [
  { name: 'New',           color: '#2563eb', hex: '#1250D7', active: true },
  { name: 'Contacted',     color: '#d79212', hex: '#D79212', active: true },
  { name: 'Qualified',     color: '#d712a6', hex: '#D712A6', active: true },
  { name: 'Proposal Sent', color: '#29c5cd', hex: '#056E2C', active: true },
  { name: 'Negotiation',   color: '#b0d712', hex: '#B0D712', active: true },
  { name: 'Won',           color: '#16a34a', hex: '#FF346D', active: true },
  { name: 'Lost',          color: '#dc2626', hex: '#E5B4A1', active: true },
  { name: 'Pending',       color: '#db7c7c', hex: '#DB7C7C', active: true },
];

const LEAD_TYPES: TypeItem[] = [
  { name: 'Call',       active: true  },
  { name: 'Email',      active: true  },
  { name: 'Meeting',    active: false },
  { name: 'Site Visit', active: false },
  { name: 'Demo',       active: false },
  { name: 'Other',      active: false },
];

const LEAD_SOURCES: TypeItem[] = [
  { name: 'Website',      active: true  },
  { name: 'Referral',     active: true  },
  { name: 'Social Media', active: false },
  { name: 'Campaign',     active: false },
];

const LEAD_RULES: RuleItem[] = [
  { label: 'Enable web forms',                     active: true,  hasInfo: true },
  { label: 'Auto-create leads from website forms',  active: true  },
  { label: 'Auto-create leads from email',          active: false },
  { label: 'Auto-archive lost leads',               active: false },
  { label: 'Duplicate detection',                   active: false },
  { label: 'Default assignment (Round Robin)',       active: false },
  { label: 'Auto assign on create',                 active: false },
  { label: 'Allow staff self assign',               active: false },
  { label: 'Business hours only',                   active: false },
];

const LEAD_CARD_FIELDS: CardField[] = [
  { name: 'Company Name',       active: true  },
  { name: 'Product Interested', active: true  },
  { name: 'Quantity',           active: false },
  { name: 'Location',           active: true  },
  { name: 'Created On',         active: true  },
  { name: 'Lead Owner',         active: true  },
  { name: 'Lead Source',        active: false },
  { name: 'Email',              active: true  },
  { name: 'Contact',            active: true  },
  { name: 'Whatsapp',           active: true  },
];

// ── Tasks Management Data ──

const TASK_STAGES: StageItem[] = [
  { name: 'New',         color: '#2563eb', hex: '#1250D7', active: true },
  { name: 'Active',      color: '#d79212', hex: '#D79212', active: true },
  { name: 'In progress', color: '#d712a6', hex: '#D712A6', active: true },
  { name: 'Completed',   color: '#056e2c', hex: '#056E2C', active: true },
  { name: 'Pending',     color: '#db7c7c', hex: '#DB7C7C', active: true },
  { name: 'Overdue',     color: '#d71215', hex: '#DB7C7C', active: true },
];

const TASK_PRIORITIES: StageItem[] = [
  { name: 'Low',    color: '#2563eb', hex: '#1250D7', active: true },
  { name: 'Medium', color: '#d79212', hex: '#D79212', active: true },
  { name: 'High',   color: '#d712a6', hex: '#D712A6', active: true },
];

const TASK_TYPES: TypeItem[] = [
  { name: 'Call',       active: true  },
  { name: 'Email',      active: true  },
  { name: 'Meeting',    active: false },
  { name: 'Site Visit', active: false },
  { name: 'Demo',       active: false },
  { name: 'Other',      active: false },
];

const TASK_RULES: RuleItem[] = [
  { label: 'Auto-create tasks on lead creation',                  active: true  },
  { label: 'Auto-create tasks on stage change',                   active: true  },
  { label: 'Allow staff self-assign tasks',                       active: false },
  { label: 'Prevent closing high-priority tasks without remarks', active: false },
  { label: 'Allow reopen completed tasks',                        active: false },
  { label: 'Block task completion until dependency is done',      active: false },
  { label: 'Auto-close tasks when deal is closed',                active: false },
  { label: 'Auto-cancel tasks when lead is lost',                 active: false },
  { label: 'Auto-reschedule overdue tasks',                       active: false },
];

// ── Follow-ups Management Data ──

const FOLLOWUP_TYPES: TypeItem[] = [
  { name: 'Call',       active: true  },
  { name: 'Email',      active: true  },
  { name: 'Meeting',    active: false },
  { name: 'Site Visit', active: false },
  { name: 'Demo',       active: false },
  { name: 'Other',      active: false },
];

const FOLLOWUP_TYPES_2: TypeItem[] = [
  { name: 'Call',    active: true  },
  { name: 'Email',   active: true  },
  { name: 'Meeting', active: false },
  { name: 'Other',   active: false },
];

const FOLLOWUP_RULES: RuleItem[] = [
  { label: 'Auto-create follow-ups on lead creation',    active: true  },
  { label: 'Auto-create follow-ups on stage change',     active: true  },
  { label: 'Auto-cancel follow-ups when deal is closed', active: false },
  { label: 'Auto-reschedule missed follow-ups',          active: false },
  { label: 'Allow editing follow-ups created by others', active: false },
  { label: 'Allow notes on follow ups',                  active: false },
  { label: 'Default assignment (Round Robin)',            active: false },
];

// ── Organization: Company Profile Data ──

const COMPANY_SOCIAL_MEDIA: SocialMediaItem[] = [
  { icon: 'linkedin',  label: 'LinkedIn',  url: 'https://linkedin.com/company/startuphub'  },
  { icon: 'facebook',  label: 'Facebook',  url: 'https://facebook.com/startuphub'          },
  { icon: 'instagram', label: 'Instagram', url: 'https://instagram.com/startuphub'         },
];

// ── Organization: Territory Data ──

const SERVICE_ZONES: ServiceZone[] = [
  { name: 'Zone A', label: 'Metro Austin',   color: '#2563eb', counties: 'Travis, Williamson, Hays',  radius: '25 mi', type: 'Standard' },
  { name: 'Zone B', label: 'Greater Austin',  color: '#9225eb', counties: 'Bastrop, Caldwell, Burnet', radius: '25 mi', type: 'Standard' },
  { name: 'Zone C', label: 'Extended',        color: '#e78311', counties: 'Bell, McLennan, Comal',     radius: '25 mi', type: 'Standard' },
];

const TERRITORY_RULES: RuleItem[] = [
  { label: 'Auto-Flag out-of-zone lead',    active: true,  hasInfo: true },
  { label: 'Require zone on new lead',       active: true  },
  { label: 'Zone based pricing',             active: false },
  { label: 'Show zone on quotes/invoices',   active: false },
];

// ── Organization: Business Contacts Data ──

const BUSINESS_CONTACTS: ContactItem[] = [
  { initials: 'AY', name: 'Amith Yadav',     badge: 'Primary Contact', role: 'Owner',          email: 'amith@startuphub.com', phone: '+91 9898787878' },
  { initials: 'MK', name: 'Meera Krishnan',   badge: 'Billing Contact', role: 'Office Manager', email: 'meera@startuphub.com', phone: '+91 9898123456' },
];

const BUSINESS_RULES: RuleItem[] = [
  { label: 'Restrict activities to working hours',      active: true },
  { label: 'Permit tasks and follow-ups on weekends',   active: true },
];

// ── Organization: Legal Data ──

const LEGAL_DOCUMENTS: LegalDocument[] = [
  { type: 'Certificate of Incorporation', file: 'incorporation_cert.pdf',  size: '245 KB', status: 'Uploaded' },
  { type: 'GST Certificate',              file: 'gst_certificate.pdf',     size: '180 KB', status: 'Uploaded' },
  { type: 'Trade License',                file: 'trade_certificate.pdf',   size: '180 KB', status: 'Uploaded' },
];

const POLICIES: PolicyItem[] = [
  { name: 'Privacy Policy',    lastUpdated: '12 Jan 2025', version: '2.1' },
  { name: 'Terms of Service',  lastUpdated: '10 Jan 2025', version: '3.0' },
  { name: 'Refund Policy',     lastUpdated: '05 Jan 2025', version: '1.5' },
];

// ─────────────────────────────────────────────────────────────────────────────
// Helper Components
// ─────────────────────────────────────────────────────────────────────────────

function Toggle({ active }: { active: boolean }) {
  return (
    <div
      className="relative flex-shrink-0 cursor-pointer"
      style={{
        width: 26,
        height: 13,
        borderRadius: 42,
        background: active ? '#818fa5' : '#eeecec',
      }}
    >
      <div
        className="absolute rounded-full"
        style={{
          width: 11,
          height: 11,
          top: 1,
          left: active ? 14 : 1,
          background: active ? '#dfdfdf' : '#acacac',
          transition: 'left 0.2s',
        }}
      />
    </div>
  );
}

function SectionHeader({
  title,
  buttonLabel,
  subtitle,
}: {
  title: string;
  buttonLabel: string;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col gap-1 mb-3">
      <div className="flex items-center justify-between">
        <span className="text-[14px] font-bold" style={{ color: '#000000' }}>
          {title}
        </span>
        <button className="flex items-center gap-1">
          <Plus size={14} style={{ color: '#113999' }} />
          <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>
            {buttonLabel}
          </span>
        </button>
      </div>
      {subtitle && (
        <span className="text-[12px]" style={{ color: '#696868' }}>
          {subtitle}
        </span>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Page Component
// ─────────────────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const navigate = useNavigate();
  const [crmExpanded,    setCrmExpanded]    = useState(false);
  const [activeSection,  setActiveSection]  = useState('crm');
  const [expandedItems,  setExpandedItems]  = useState<string[]>([]);

  function toggleAccordion(id: string) {
    setExpandedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }

  // ── Render: General Settings ─────────────────────────────────────────────

  function renderGeneralContent() {
    return (
      <div className="flex flex-col gap-0">

        {/* Section header: General + Add field */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-[14px] font-bold" style={{ color: '#000000' }}>General</span>
          <button className="flex items-center gap-1">
            <Plus size={14} style={{ color: '#113999' }} />
            <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>Add field</span>
          </button>
        </div>

        {/* Form fields — 2-column grid */}
        <div className="flex flex-col gap-5">

          {/* Row 1: App Name | Language */}
          <div className="flex gap-[58px]">
            <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
              <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>App Name</span>
              <div
                className="flex items-center h-[40px] px-3 rounded-[8px]"
                style={{ border: '1px solid #e2e8f0' }}
              >
                <span className="text-[12px] font-medium" style={{ color: '#202124' }}>Nexo CRM</span>
              </div>
            </div>
            <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
              <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Language</span>
              <div
                className="flex items-center justify-between h-[40px] px-3 rounded-[8px]"
                style={{ border: '1px solid #e2e8f0' }}
              >
                <span className="text-[12px] font-medium" style={{ color: '#202124' }}>English (US)</span>
                <div
                  className="w-[23px] h-[23px] rounded-[3px] flex items-center justify-center flex-shrink-0"
                  style={{ background: '#ebf0f4' }}
                >
                  <ChevronDown size={12} style={{ color: '#4a5565' }} />
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Time Zone | Date Format */}
          <div className="flex gap-[58px]">
            <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
              <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Time Zone</span>
              <div
                className="flex items-center justify-between h-[40px] px-3 rounded-[8px]"
                style={{ border: '1px solid #e2e8f0' }}
              >
                <span className="text-[12px] font-medium" style={{ color: '#202124' }}>Asia/kolkata (IST) UTC+5:30</span>
                <div
                  className="w-[23px] h-[23px] rounded-[3px] flex items-center justify-center flex-shrink-0"
                  style={{ background: '#ebf0f4' }}
                >
                  <ChevronDown size={12} style={{ color: '#4a5565' }} />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
              <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Date Format</span>
              <div
                className="flex items-center h-[40px] px-3 rounded-[8px]"
                style={{ border: '1px solid #e2e8f0' }}
              >
                <span className="text-[12px] font-medium" style={{ color: '#202124' }}>DD/MM/YYYY</span>
              </div>
            </div>
          </div>

          {/* Row 3: Default Currency | First Day of Week */}
          <div className="flex gap-[58px]">
            <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
              <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Default Currency</span>
              <div
                className="flex items-center h-[40px] px-3 rounded-[8px]"
                style={{ border: '1px solid #e2e8f0' }}
              >
                <span className="text-[12px] font-medium" style={{ color: '#202124' }}>INR ₹</span>
              </div>
            </div>
            <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
              <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>First Day of Week</span>
              <div
                className="flex items-center justify-between h-[40px] px-3 rounded-[8px]"
                style={{ border: '1px solid #e2e8f0' }}
              >
                <span className="text-[12px] font-medium" style={{ color: '#202124' }}>Monday</span>
                <div
                  className="w-[23px] h-[23px] rounded-[3px] flex items-center justify-center flex-shrink-0"
                  style={{ background: '#ebf0f4' }}
                >
                  <ChevronDown size={12} style={{ color: '#4a5565' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dark mode toggle row */}
        <div
          className="flex items-center justify-between rounded-[8px] px-3 mt-5"
          style={{ height: 44 }}
        >
          <span className="text-[14px] font-semibold" style={{ color: '#4a5565' }}>Dark mode</span>
          <Toggle active={false} />
        </div>

        {/* Logo Management section */}
        <div
          className="rounded-[8px] p-5 mt-4"
          style={{ background: '#ecf2ff' }}
        >
          {/* Section title */}
          <span className="text-[14px] font-bold" style={{ color: '#000000' }}>Logo Management</span>

          <div className="flex gap-[87px] mt-4">

            {/* Left: Logo card */}
            <div
              className="rounded-[12px] p-[14px] flex flex-col gap-4 flex-shrink-0"
              style={{ width: 269, background: '#ffffff' }}
            >
              {/* Remove + Replace buttons */}
              <div className="flex items-center gap-3">
                <button
                  className="flex items-center justify-center rounded-[4px]"
                  style={{ width: 100, height: 30, background: '#f3f4f6' }}
                >
                  <span className="text-[14px] font-medium" style={{ color: '#364153' }}>Remove</span>
                </button>
                <button
                  className="flex items-center justify-center rounded-[4px]"
                  style={{ width: 104, height: 31, background: '#152856' }}
                >
                  <span className="text-[14px] font-medium text-white">Replace</span>
                </button>
              </div>

              {/* Logo avatar + description */}
              <div className="flex flex-col gap-2">
                <div
                  className="flex items-center justify-center rounded-[8px]"
                  style={{ width: 55, height: 53, background: '#113999' }}
                >
                  <span className="text-[20px] font-bold text-white">C</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[14px] font-medium" style={{ color: '#000000' }}>Profile / DP</span>
                  <span className="text-[12px] font-medium" style={{ color: '#747373' }}>
                    Used as your organization avatar
                  </span>
                  <span className="text-[12px]" style={{ color: '#848383' }}>
                    Recommended: 200x200px, PNG or SVG
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Brand colors */}
            <div className="flex flex-col gap-5" style={{ width: 335 }}>

              {/* Primary Brand Color */}
              <div className="flex flex-col gap-2">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[14px] font-semibold" style={{ color: '#4a5565' }}>Primary Brand Color</span>
                  <span className="text-[12px]" style={{ color: '#6a6969' }}>
                    Click the color indicator to select a color from the picker
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className="rounded-[4px] flex-shrink-0"
                    style={{ width: 36, height: 36, background: '#152856' }}
                  />
                  <div
                    className="flex items-center px-[10px] rounded-[4px]"
                    style={{ width: 74, height: 30, background: '#ffffff', border: '1px solid #e2e8f0' }}
                  >
                    <span className="text-[12px]" style={{ color: '#202124' }}>#1250D7</span>
                  </div>
                </div>
              </div>

              {/* Secondary Color (Optional) */}
              <div className="flex flex-col gap-2">
                <span className="text-[14px] font-semibold" style={{ color: '#4a5565' }}>
                  Secondary Color (Optional)
                </span>
                <div className="flex items-center gap-3">
                  <div
                    className="rounded-[4px] flex-shrink-0"
                    style={{ width: 36, height: 36, background: '#7e97ce' }}
                  />
                  <div
                    className="flex items-center px-[10px] rounded-[4px]"
                    style={{ width: 74, height: 30, background: '#ffffff', border: '1px solid #e2e8f0' }}
                  >
                    <span className="text-[12px]" style={{ color: '#202124' }}>#1250D7</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    );
  }

  // ── Render: Leads Management ──────────────────────────────────────────────

  function renderLeadsContent() {
    return (
      <div className="flex flex-col gap-4 px-4 pb-4">

        {/* Lead Stages */}
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>
          <SectionHeader
            title="Lead Stages"
            buttonLabel="Add Stage"
            subtitle="Click the color indicator to select a color from the picker"
          />
          <div className="flex flex-col gap-[6px]">
            {LEAD_STAGES.map((stage) => (
              <div
                key={stage.name}
                className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                style={{ background: '#ffffff' }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-[18px] h-[18px] rounded-full flex-shrink-0"
                    style={{ background: stage.color }}
                  />
                  <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                    {stage.name}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className="flex items-center rounded-[8px] px-2 h-[24px]"
                    style={{ border: '1px solid #e2e8f0', background: '#ffffff' }}
                  >
                    <span className="text-[10px]" style={{ color: '#4a5565' }}>
                      {stage.hex}
                    </span>
                  </div>
                  <Toggle active={stage.active} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lead Types */}
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>
          <SectionHeader title="Lead Types" buttonLabel="Add Lead Type" />
          <div className="flex flex-col gap-[6px]">
            {LEAD_TYPES.map((type) => (
              <div
                key={type.name}
                className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                style={{ background: '#ffffff' }}
              >
                <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                  {type.name}
                </span>
                <Toggle active={type.active} />
              </div>
            ))}
          </div>
        </div>

        {/* Lead Source */}
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>
          <SectionHeader title="Lead Source" buttonLabel="Add Source" />
          <div className="flex flex-col gap-[6px]">
            {LEAD_SOURCES.map((src) => (
              <div
                key={src.name}
                className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                style={{ background: '#ffffff' }}
              >
                <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                  {src.name}
                </span>
                <Toggle active={src.active} />
              </div>
            ))}
          </div>
        </div>

        {/* Lead Rules */}
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>
          <SectionHeader title="Lead Rules" buttonLabel="Add Method" />
          <div className="flex flex-col gap-[6px]">
            {LEAD_RULES.map((rule) => (
              <div
                key={rule.label}
                className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                style={{ background: '#ffffff' }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                    {rule.label}
                  </span>
                  {rule.hasInfo && <Info size={14} style={{ color: '#9aa0a6' }} />}
                </div>
                <Toggle active={rule.active} />
              </div>
            ))}
          </div>
        </div>

        {/* Lead Card Customization */}
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>
          <SectionHeader
            title="Lead Card Customization"
            buttonLabel="Add Custom Field"
            subtitle="Drag fields to rearrange their order"
          />
          <div className="flex gap-4">
            {/* Left: Field list */}
            <div className="flex-1 flex flex-col gap-[6px]">
              {LEAD_CARD_FIELDS.map((field) => (
                <div
                  key={field.name}
                  className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                  style={{ background: '#ffffff' }}
                >
                  <div className="flex items-center gap-2">
                    <GripVertical size={14} style={{ color: '#c0c0c0' }} />
                    <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                      {field.name}
                    </span>
                  </div>
                  <Toggle active={field.active} />
                </div>
              ))}
            </div>

            {/* Right: Preview Card */}
            <div
              className="flex-shrink-0 rounded-[12px] p-4 flex flex-col"
              style={{ width: 280, background: '#ffffff', border: '1px solid #e2e8f0' }}
            >
              {/* Tab headers */}
              <div className="flex gap-1 mb-3 flex-wrap">
                {['Card View (Mobile)', 'Detail View (Mobile)', 'List View (Web)', 'Detail View (Web)'].map(
                  (tab, i) => (
                    <span
                      key={tab}
                      className="text-[10px] px-2 py-1 rounded-[4px] cursor-pointer"
                      style={{
                        background: i === 0 ? '#ebf0f4' : 'transparent',
                        color: i === 0 ? '#152856' : '#9aa0a6',
                        fontWeight: i === 0 ? 600 : 400,
                      }}
                    >
                      {tab}
                    </span>
                  ),
                )}
              </div>

              {/* Preview card */}
              <div
                className="rounded-[10px] p-3 flex flex-col gap-2"
                style={{ background: '#f8fafc', border: '1px solid #eef2f6' }}
              >
                {/* Avatar + Score */}
                <div className="flex items-start gap-2">
                  <div className="relative">
                    <div
                      className="w-[43px] h-[43px] rounded-[6px] flex items-center justify-center"
                      style={{ background: '#074adb' }}
                    >
                      <span className="text-[14px] font-bold text-white">AS</span>
                    </div>
                    <div
                      className="absolute -top-1 -right-1 w-[18px] h-[18px] rounded-full flex items-center justify-center"
                      style={{ background: '#e71111' }}
                    >
                      <span className="text-[9px] font-bold text-white">12</span>
                    </div>
                  </div>
                  <div className="flex flex-col flex-1">
                    <span className="text-[13px]" style={{ color: '#000000' }}>
                      Amit Patel (L1001)
                    </span>
                    <span className="text-[11px]" style={{ color: '#201f1f' }}>
                      StartupHub
                    </span>
                    <span className="text-[11px]" style={{ color: '#535151' }}>
                      CRM Software
                    </span>
                  </div>
                </div>

                {/* Status + Time */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <div
                      className="w-[9px] h-[9px] rounded-full"
                      style={{ background: '#074adb' }}
                    />
                    <span className="text-[11px]" style={{ color: '#000000' }}>New</span>
                  </div>
                  <span className="text-[11px]" style={{ color: '#959393' }}>2h ago</span>
                </div>

                {/* Assignees + Eye */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div
                      className="w-[22px] h-[22px] rounded-full flex items-center justify-center text-[8px] font-semibold text-white"
                      style={{ background: '#074adb' }}
                    >
                      AP
                    </div>
                    <div
                      className="w-[22px] h-[22px] rounded-full flex items-center justify-center text-[8px] font-semibold text-white -ml-2"
                      style={{ background: '#d79212', border: '1.5px solid #ffffff' }}
                    >
                      SK
                    </div>
                    <span className="text-[11px] ml-1" style={{ color: '#424141' }}>
                      +2 more
                    </span>
                  </div>
                  <div
                    className="w-[28px] h-[28px] rounded-[8px] flex items-center justify-center"
                    style={{ background: '#eff7ff' }}
                  >
                    <Eye size={14} style={{ color: '#4a5565' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Render: Tasks Management ──────────────────────────────────────────────

  function renderTasksContent() {
    return (
      <div className="flex flex-col gap-4 px-4 pb-4">

        {/* Task Stages */}
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>
          <SectionHeader title="Task Stages" buttonLabel="Add Stage" />
          <div className="flex flex-col gap-[6px]">
            {TASK_STAGES.map((stage) => (
              <div
                key={stage.name}
                className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                style={{ background: '#ffffff' }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-[18px] h-[18px] rounded-full flex-shrink-0"
                    style={{ background: stage.color }}
                  />
                  <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                    {stage.name}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className="flex items-center rounded-[8px] px-2 h-[24px]"
                    style={{ border: '1px solid #e2e8f0', background: '#ffffff' }}
                  >
                    <span className="text-[10px]" style={{ color: '#4a5565' }}>
                      {stage.hex}
                    </span>
                  </div>
                  <Toggle active={stage.active} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Task Priority */}
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>
          <SectionHeader title="Task Priority" buttonLabel="Add Stage" />
          <div className="flex flex-col gap-[6px]">
            {TASK_PRIORITIES.map((p) => (
              <div
                key={p.name}
                className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                style={{ background: '#ffffff' }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-[18px] h-[18px] rounded-full flex-shrink-0"
                    style={{ background: p.color }}
                  />
                  <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                    {p.name}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className="flex items-center rounded-[8px] px-2 h-[24px]"
                    style={{ border: '1px solid #e2e8f0', background: '#ffffff' }}
                  >
                    <span className="text-[10px]" style={{ color: '#4a5565' }}>
                      {p.hex}
                    </span>
                  </div>
                  <Toggle active={p.active} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Task Types */}
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>
          <SectionHeader title="Task Types" buttonLabel="Add Task Type" />
          <div className="flex flex-col gap-[6px]">
            {TASK_TYPES.map((type) => (
              <div
                key={type.name}
                className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                style={{ background: '#ffffff' }}
              >
                <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                  {type.name}
                </span>
                <Toggle active={type.active} />
              </div>
            ))}
          </div>
        </div>

        {/* Task Creation Rules */}
        <div className="rounded-[8px] p-4" style={{ background: '#ffffff' }}>
          <SectionHeader title="Task Creation Rules" buttonLabel="Add Method" />
          <div className="flex flex-col gap-5">

            {/* Add Task Method — Radio */}
            <div className="flex flex-col gap-2">
              <span className="text-[14px] font-semibold" style={{ color: '#1a1a1a' }}>
                Add Task Method
              </span>
              <div className="flex items-center gap-6">
                {['Manual', 'Auto Created', 'Both'].map((opt) => (
                  <label key={opt} className="flex items-center gap-2 cursor-pointer">
                    <div
                      className="w-[16px] h-[16px] rounded-[3px] flex items-center justify-center"
                      style={{ border: '1px solid #d0d5dd' }}
                    >
                      {opt === 'Both' && (
                        <div
                          className="w-[8px] h-[8px] rounded-[1px]"
                          style={{ background: '#152856' }}
                        />
                      )}
                    </div>
                    <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                      {opt}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Auto-create Task on — Checkboxes */}
            <div className="flex flex-col gap-2">
              <span className="text-[14px] font-semibold" style={{ color: '#1a1a1a' }}>
                Auto-create Task on
              </span>
              <div className="flex items-center gap-6">
                {['Lead Creation', 'Stage Change', 'Missed Follow-up'].map((opt) => (
                  <label key={opt} className="flex items-center gap-2 cursor-pointer">
                    <div
                      className="w-[16px] h-[16px] rounded-[3px]"
                      style={{ border: '1px solid #d0d5dd' }}
                    />
                    <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                      {opt}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Auto-close tasks after */}
            <div className="flex flex-col gap-2">
              <span className="text-[14px] font-semibold" style={{ color: '#1a1a1a' }}>
                Auto-close tasks after
              </span>
              <div className="flex items-center gap-2">
                <div
                  className="flex items-center justify-center rounded-[8px] h-[44px] w-[45px]"
                  style={{ border: '1px solid #e2e8f0', background: '#ffffff' }}
                >
                  <span className="text-[14px] font-medium" style={{ color: '#202124' }}>
                    15
                  </span>
                </div>
                <div
                  className="flex items-center justify-between rounded-[8px] h-[44px] px-3"
                  style={{ width: 115, border: '1px solid #e2e8f0', background: '#ffffff' }}
                >
                  <span className="text-[14px] font-medium" style={{ color: '#202124' }}>
                    Days
                  </span>
                  <div
                    className="w-[28px] h-[28px] rounded-[8px] flex items-center justify-center"
                    style={{ background: '#efefef' }}
                  >
                    <ChevronDown size={12} style={{ color: '#4a5565' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Visibility Scope */}
            <div className="flex flex-col gap-2">
              <span className="text-[14px] font-semibold" style={{ color: '#1a1a1a' }}>
                Visibility Scope
              </span>
              <div
                className="flex items-center justify-between rounded-[8px] h-[44px] px-3"
                style={{ width: 180, border: '1px solid #e2e8f0', background: '#ffffff' }}
              >
                <span className="text-[14px] font-medium" style={{ color: '#202124' }}>
                  Team
                </span>
                <div
                  className="w-[28px] h-[28px] rounded-[8px] flex items-center justify-center"
                  style={{ background: '#efefef' }}
                >
                  <ChevronDown size={12} style={{ color: '#4a5565' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Task Rules */}
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>
          <SectionHeader title="Task Rules" buttonLabel="Add Method" />
          <div className="flex flex-col gap-[6px]">
            {TASK_RULES.map((rule) => (
              <div
                key={rule.label}
                className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                style={{ background: '#ffffff' }}
              >
                <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                  {rule.label}
                </span>
                <Toggle active={rule.active} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── Render: Follow-ups Management ─────────────────────────────────────────

  function renderFollowupsContent() {
    return (
      <div className="flex flex-col gap-4 px-4 pb-4">

        {/* Follow-up Types */}
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>
          <SectionHeader title="Follow-up Types" buttonLabel="Add Follow-up Type" />
          <div className="flex flex-col gap-[6px]">
            {FOLLOWUP_TYPES.map((type) => (
              <div
                key={type.name}
                className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                style={{ background: '#ffffff' }}
              >
                <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                  {type.name}
                </span>
                <Toggle active={type.active} />
              </div>
            ))}
          </div>
        </div>

        {/* Follow-up Creation Rules */}
        <div className="rounded-[8px] p-4" style={{ background: '#ffffff' }}>
          <SectionHeader title="Follow-up Creation Rules" buttonLabel="Add Method" />
          <div className="flex flex-col gap-5">

            {/* Add Follow-Up Method — Radio */}
            <div className="flex flex-col gap-2">
              <span className="text-[14px] font-semibold" style={{ color: '#1a1a1a' }}>
                Add Follow-Up Method
              </span>
              <div className="flex items-center gap-6">
                {['Manual', 'Auto Created', 'Both'].map((opt) => (
                  <label key={opt} className="flex items-center gap-2 cursor-pointer">
                    <div
                      className="w-[16px] h-[16px] rounded-[3px] flex items-center justify-center"
                      style={{ border: '1px solid #d0d5dd' }}
                    >
                      {opt === 'Both' && (
                        <div
                          className="w-[8px] h-[8px] rounded-[1px]"
                          style={{ background: '#152856' }}
                        />
                      )}
                    </div>
                    <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                      {opt}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Auto-create follow-ups on — Checkboxes */}
            <div className="flex flex-col gap-2">
              <span className="text-[14px] font-semibold" style={{ color: '#1a1a1a' }}>
                Auto-create follow-ups on
              </span>
              <div className="flex items-center gap-6">
                {['Lead Creation', 'Stage Change'].map((opt) => (
                  <label key={opt} className="flex items-center gap-2 cursor-pointer">
                    <div
                      className="w-[16px] h-[16px] rounded-[3px]"
                      style={{ border: '1px solid #d0d5dd' }}
                    />
                    <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                      {opt}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Reminder Timing */}
            <div className="flex flex-col gap-2">
              <span className="text-[14px] font-semibold" style={{ color: '#1a1a1a' }}>
                Reminder Timing
              </span>
              <div className="flex items-center gap-2">
                <div
                  className="flex items-center justify-center rounded-[8px] h-[44px] w-[45px]"
                  style={{ border: '1px solid #e2e8f0', background: '#ffffff' }}
                >
                  <span className="text-[14px] font-medium" style={{ color: '#202124' }}>
                    15
                  </span>
                </div>
                <div
                  className="flex items-center justify-between rounded-[8px] h-[44px] px-3"
                  style={{ width: 115, border: '1px solid #e2e8f0', background: '#ffffff' }}
                >
                  <span className="text-[14px] font-medium" style={{ color: '#202124' }}>
                    Minutes
                  </span>
                  <div
                    className="w-[28px] h-[28px] rounded-[8px] flex items-center justify-center"
                    style={{ background: '#efefef' }}
                  >
                    <ChevronDown size={12} style={{ color: '#4a5565' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Follow-up Types (second set) */}
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>
          <SectionHeader title="Follow-up Types" buttonLabel="Add Follow-up Type" />
          <div className="flex flex-col gap-[6px]">
            {FOLLOWUP_TYPES_2.map((type) => (
              <div
                key={type.name}
                className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                style={{ background: '#ffffff' }}
              >
                <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                  {type.name}
                </span>
                <Toggle active={type.active} />
              </div>
            ))}
          </div>
        </div>

        {/* Follow-up Rules */}
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>
          <SectionHeader title="Follow-up Rules" buttonLabel="Add Method" />
          <div className="flex flex-col gap-[6px]">
            {FOLLOWUP_RULES.map((rule) => (
              <div
                key={rule.label}
                className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                style={{ background: '#ffffff' }}
              >
                <span className="text-[14px]" style={{ color: '#1a1a1a' }}>
                  {rule.label}
                </span>
                <Toggle active={rule.active} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── Render: Company Profile ───────────────────────────────────────────────

  function renderCompanyContent() {
    const SOCIAL_ICONS = { linkedin: Linkedin, facebook: Facebook, instagram: Instagram };
    return (
      <div className="flex flex-col gap-0 px-4 pb-4">
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>

          {/* Sub-header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-[14px] font-semibold" style={{ color: '#4a5565' }}>Company Profile</span>
            <button className="flex items-center gap-1">
              <Plus size={14} style={{ color: '#113999' }} />
              <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>Add field</span>
            </button>
          </div>

          {/* Form fields — 2-column grid */}
          <div className="flex flex-col gap-5">

            {/* Row 1: Organization Name | License Number */}
            <div className="flex gap-[58px]">
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Organization Name</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>StartupHub Pvt Ltd</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>License Number</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>LO0 - 34535</span>
                </div>
              </div>
            </div>

            {/* Row 2: Industry | Company Size */}
            <div className="flex gap-[58px]">
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Industry</span>
                <div className="flex items-center justify-between h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>Technology</span>
                  <div className="w-[23px] h-[23px] rounded-[3px] flex items-center justify-center flex-shrink-0" style={{ background: '#ebf0f4' }}>
                    <ChevronDown size={12} style={{ color: '#4a5565' }} />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Company Size</span>
                <div className="flex items-center justify-between h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>1 - 10 Employees</span>
                  <div className="w-[23px] h-[23px] rounded-[3px] flex items-center justify-center flex-shrink-0" style={{ background: '#ebf0f4' }}>
                    <ChevronDown size={12} style={{ color: '#4a5565' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Row 3: Website URL | Email */}
            <div className="flex gap-[58px]">
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Website URL</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>https://www.startuphub.com</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Email</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>support@startuphub.com</span>
                </div>
              </div>
            </div>

            {/* Row 4: Phone Number | Whatsapp Number */}
            <div className="flex gap-[58px]">
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Phone Number</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>+91 9898787878</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Whatsapp Number</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>+91 9898787878</span>
                </div>
              </div>
            </div>

            {/* Row 5: Country | State */}
            <div className="flex gap-[58px]">
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Country</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>India</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>State</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>Kerala</span>
                </div>
              </div>
            </div>

            {/* Row 6: City | PIN Code */}
            <div className="flex gap-[58px]">
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>City</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>Trivandrum</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>PIN Code</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>695142</span>
                </div>
              </div>
            </div>

            {/* Row 7: Registered Address (full width) */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Registered Address</span>
              <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                <span className="text-[12px] font-medium" style={{ color: '#202124' }}>123 Business Park, Sector 62</span>
              </div>
            </div>
          </div>

          {/* Social Media sub-section */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[14px] font-bold" style={{ color: '#000000' }}>Social Media</span>
              <button className="flex items-center gap-1">
                <Plus size={14} style={{ color: '#113999' }} />
                <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>Add field</span>
              </button>
            </div>
            <div className="flex flex-col gap-[6px]">
              {COMPANY_SOCIAL_MEDIA.map((item) => {
                const Icon = SOCIAL_ICONS[item.icon];
                return (
                  <div
                    key={item.icon}
                    className="flex items-center gap-3 rounded-[8px] px-[10px] py-[10px]"
                    style={{ background: '#ffffff' }}
                  >
                    <Icon size={16} style={{ color: '#202124' }} />
                    <span className="text-[12px] font-medium" style={{ color: '#202124' }}>{item.label}</span>
                    <span className="text-[12px] font-medium ml-auto" style={{ color: '#074adb' }}>{item.url}</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    );
  }

  // ── Render: Territory & Service Area ────────────────────────────────────────

  function renderTerritoryContent() {
    return (
      <div className="flex flex-col gap-0 px-4 pb-4">
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>

          {/* Sub-header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-[14px] font-semibold" style={{ color: '#4a5565' }}>Territory & Service Area</span>
            <button className="flex items-center gap-1">
              <Plus size={14} style={{ color: '#113999' }} />
              <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>Add field</span>
            </button>
          </div>

          {/* Form fields */}
          <div className="flex flex-col gap-5">

            {/* Row 1: Primary Region | Service Radius */}
            <div className="flex gap-[58px]">
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Primary Region</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>Central Texas</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Service Radius</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>75 miles</span>
                </div>
              </div>
            </div>

            {/* Row 2: Radius Center (full width, dropdown) */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Radius Center</span>
              <div className="flex items-center justify-between h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                <span className="text-[12px] font-medium" style={{ color: '#202124' }}>Austin, TX 78701 (HQ)</span>
                <div className="w-[23px] h-[23px] rounded-[3px] flex items-center justify-center flex-shrink-0" style={{ background: '#ebf0f4' }}>
                  <ChevronDown size={12} style={{ color: '#4a5565' }} />
                </div>
              </div>
            </div>

            {/* Row 3: Website URL | Email */}
            <div className="flex gap-[58px]">
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Website URL</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>https://www.startuphub.com</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Email</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>support@startuphub.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Service Zones sub-section */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[14px] font-bold" style={{ color: '#000000' }}>Service Zones</span>
              <button className="flex items-center gap-1">
                <Plus size={14} style={{ color: '#113999' }} />
                <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>Add field</span>
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {SERVICE_ZONES.map((zone) => (
                <div
                  key={zone.name}
                  className="rounded-[8px] p-4 flex items-center justify-between"
                  style={{ background: '#ecf2ff' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-[10px] h-[10px] rounded-full flex-shrink-0" style={{ background: zone.color }} />
                    <div className="flex flex-col">
                      <span className="text-[14px] font-semibold" style={{ color: '#000000' }}>
                        {zone.name} — {zone.label}
                      </span>
                      <span className="text-[12px]" style={{ color: '#4a5565' }}>{zone.counties}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[12px]" style={{ color: '#4a5565' }}>{zone.radius}</span>
                    <span className="text-[12px]" style={{ color: '#4a5565' }}>{zone.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Service Area sub-section */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[14px] font-bold" style={{ color: '#000000' }}>Service Area</span>
              <button className="flex items-center gap-1">
                <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>Change View</span>
              </button>
            </div>
            <div
              className="rounded-[8px] flex items-center justify-center"
              style={{ background: '#ecf2ff', height: 200 }}
            >
              <span className="text-[14px]" style={{ color: '#4a5565' }}>Map preview — Coming soon</span>
            </div>
          </div>

          {/* Territory Rules sub-section */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[14px] font-bold" style={{ color: '#000000' }}>Territory Rules</span>
              <button className="flex items-center gap-1">
                <Plus size={14} style={{ color: '#113999' }} />
                <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>Add Rules</span>
              </button>
            </div>
            <div className="flex flex-col gap-[6px]">
              {TERRITORY_RULES.map((rule) => (
                <div
                  key={rule.label}
                  className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                  style={{ background: '#ffffff' }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[14px]" style={{ color: '#1a1a1a' }}>{rule.label}</span>
                    {rule.hasInfo && <Info size={14} style={{ color: '#9aa0a6' }} />}
                  </div>
                  <Toggle active={rule.active} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    );
  }

  // ── Render: Branding & Logo ─────────────────────────────────────────────────

  function renderBrandingContent() {
    return (
      <div className="flex flex-col gap-0 px-4 pb-4">
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>

          {/* Sub-header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-[14px] font-semibold" style={{ color: '#4a5565' }}>Branding & Logo</span>
            <button className="flex items-center gap-1">
              <Plus size={14} style={{ color: '#113999' }} />
              <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>Add field</span>
            </button>
          </div>

          {/* Logo Management section */}
          <div className="rounded-[8px] p-5" style={{ background: '#ecf2ff' }}>
            <span className="text-[14px] font-bold" style={{ color: '#000000' }}>Logo Management</span>

            <div className="flex gap-[87px] mt-4">

              {/* Left: Logo card */}
              <div
                className="rounded-[12px] p-[14px] flex flex-col gap-4 flex-shrink-0"
                style={{ width: 269, background: '#ffffff' }}
              >
                {/* Remove + Replace buttons */}
                <div className="flex items-center gap-3">
                  <button
                    className="flex items-center justify-center rounded-[4px]"
                    style={{ width: 100, height: 30, background: '#f3f4f6' }}
                  >
                    <span className="text-[14px] font-medium" style={{ color: '#364153' }}>Remove</span>
                  </button>
                  <button
                    className="flex items-center justify-center rounded-[4px]"
                    style={{ width: 104, height: 31, background: '#95a9db' }}
                  >
                    <span className="text-[14px] font-medium text-white">Replace</span>
                  </button>
                </div>

                {/* Logo avatar + description */}
                <div className="flex flex-col gap-2">
                  <div
                    className="flex items-center justify-center rounded-[8px]"
                    style={{ width: 55, height: 53, background: '#113999' }}
                  >
                    <span className="text-[20px] font-bold text-white">C</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[14px] font-medium" style={{ color: '#000000' }}>Profile / DP</span>
                    <span className="text-[12px] font-medium" style={{ color: '#747373' }}>
                      Used as your organization avatar
                    </span>
                    <span className="text-[12px]" style={{ color: '#848383' }}>
                      Recommended: 200x200px, PNG or SVG
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Brand colors */}
              <div className="flex flex-col gap-5" style={{ width: 335 }}>

                {/* Primary Brand Color */}
                <div className="flex flex-col gap-2">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[14px] font-semibold" style={{ color: '#4a5565' }}>Primary Brand Color</span>
                    <span className="text-[12px]" style={{ color: '#6a6969' }}>
                      Click the color indicator to select a color from the picker
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="rounded-[4px] flex-shrink-0" style={{ width: 36, height: 36, background: '#152856' }} />
                    <div
                      className="flex items-center px-[10px] rounded-[4px]"
                      style={{ width: 74, height: 30, background: '#ffffff', border: '1px solid #e2e8f0' }}
                    >
                      <span className="text-[12px]" style={{ color: '#202124' }}>#1250D7</span>
                    </div>
                  </div>
                </div>

                {/* Secondary Color (Optional) */}
                <div className="flex flex-col gap-2">
                  <span className="text-[14px] font-semibold" style={{ color: '#4a5565' }}>
                    Secondary Color (Optional)
                  </span>
                  <div className="flex items-center gap-3">
                    <div className="rounded-[4px] flex-shrink-0" style={{ width: 36, height: 36, background: '#7e97ce' }} />
                    <div
                      className="flex items-center px-[10px] rounded-[4px]"
                      style={{ width: 74, height: 30, background: '#ffffff', border: '1px solid #e2e8f0' }}
                    >
                      <span className="text-[12px]" style={{ color: '#202124' }}>#1250D7</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // ── Render: Business Contacts & Preferences ─────────────────────────────────

  function renderContactsContent() {
    return (
      <div className="flex flex-col gap-0 px-4 pb-4">
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>

          {/* Sub-header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-[14px] font-semibold" style={{ color: '#4a5565' }}>Business Contacts & Preferences</span>
            <button className="flex items-center gap-1">
              <Plus size={14} style={{ color: '#113999' }} />
              <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>Add Contact</span>
            </button>
          </div>

          {/* Contact cards */}
          <div className="flex flex-col gap-3">
            {BUSINESS_CONTACTS.map((contact) => (
              <div
                key={contact.initials}
                className="rounded-[8px] p-8 flex items-center justify-between"
                style={{ background: '#ffffff' }}
              >
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div
                    className="flex items-center justify-center rounded-full flex-shrink-0"
                    style={{ width: 44, height: 44, background: '#224cb3' }}
                  >
                    <span className="text-[14px] font-bold text-white">{contact.initials}</span>
                  </div>
                  {/* Info */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[14px] font-semibold" style={{ color: '#000000' }}>{contact.name}</span>
                      <span
                        className="text-[10px] font-medium px-2 py-0.5 rounded-[4px]"
                        style={{ background: '#e0e8f7', color: '#152856' }}
                      >
                        {contact.badge}
                      </span>
                    </div>
                    <span className="text-[12px]" style={{ color: '#4a5565' }}>{contact.role}</span>
                    <div className="flex items-center gap-4 mt-1">
                      <div className="flex items-center gap-1.5">
                        <Mail size={12} style={{ color: '#4a5565' }} />
                        <span className="text-[12px]" style={{ color: '#4a5565' }}>{contact.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone size={12} style={{ color: '#4a5565' }} />
                        <span className="text-[12px]" style={{ color: '#4a5565' }}>{contact.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Action buttons */}
                <div className="flex items-center gap-3">
                  <button
                    className="flex items-center justify-center rounded-[4px]"
                    style={{ width: 80, height: 30, background: '#f3f4f6' }}
                  >
                    <span className="text-[14px] font-medium" style={{ color: '#364153' }}>Remove</span>
                  </button>
                  <button
                    className="flex items-center justify-center rounded-[4px]"
                    style={{ width: 80, height: 30, background: '#95a9db' }}
                  >
                    <span className="text-[14px] font-medium text-white">Edit</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Business Days sub-section */}
          <div className="mt-6 rounded-[8px] p-5" style={{ background: '#ecf2ff' }}>
            <span className="text-[14px] font-bold" style={{ color: '#000000' }}>Business Days</span>
            <div className="flex items-center gap-2 mt-3">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => {
                const isSelected = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(day);
                return (
                  <button
                    key={day}
                    className="flex items-center justify-center rounded-[8px] text-[12px] font-medium"
                    style={{
                      width: 52,
                      height: 34,
                      background: isSelected ? '#d4dff5' : '#ffffff',
                      color: isSelected ? '#152856' : '#4a5565',
                      border: isSelected ? 'none' : '1px solid #e2e8f0',
                    }}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {/* Working Hours */}
            <div className="flex items-center gap-3 mt-4">
              <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Working Hours</span>
              <div className="flex items-center gap-2">
                <div
                  className="flex items-center gap-2 h-[34px] px-3 rounded-[8px]"
                  style={{ background: '#ffffff', border: '1px solid #e2e8f0' }}
                >
                  <Clock size={12} style={{ color: '#4a5565' }} />
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>09:00 AM</span>
                </div>
                <span className="text-[12px]" style={{ color: '#4a5565' }}>To</span>
                <div
                  className="flex items-center gap-2 h-[34px] px-3 rounded-[8px]"
                  style={{ background: '#ffffff', border: '1px solid #e2e8f0' }}
                >
                  <Clock size={12} style={{ color: '#4a5565' }} />
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>06:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Business Rules sub-section */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[14px] font-bold" style={{ color: '#000000' }}>Business Rules</span>
              <button className="flex items-center gap-1">
                <Plus size={14} style={{ color: '#113999' }} />
                <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>Add Rules</span>
              </button>
            </div>
            <div className="flex flex-col gap-[6px]">
              {BUSINESS_RULES.map((rule) => (
                <div
                  key={rule.label}
                  className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                  style={{ background: '#ffffff' }}
                >
                  <span className="text-[14px]" style={{ color: '#1a1a1a' }}>{rule.label}</span>
                  <Toggle active={rule.active} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    );
  }

  // ── Render: Legal & Compliance ──────────────────────────────────────────────

  function renderLegalContent() {
    return (
      <div className="flex flex-col gap-0 px-4 pb-4">
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>

          {/* Sub-header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-[14px] font-semibold" style={{ color: '#4a5565' }}>Legal Documents</span>
            <button className="flex items-center gap-1">
              <Upload size={14} style={{ color: '#113999' }} />
              <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>Upload Document</span>
            </button>
          </div>

          {/* Documents table */}
          <div className="rounded-[8px] overflow-hidden" style={{ background: '#ffffff' }}>
            {/* Table header */}
            <div
              className="flex items-center h-[44px] px-4"
              style={{ background: '#ebf0f4' }}
            >
              <span className="text-[12px] font-semibold flex-1" style={{ color: '#4a5565', width: '30%' }}>DOCUMENT TYPE</span>
              <span className="text-[12px] font-semibold flex-1" style={{ color: '#4a5565', width: '30%' }}>FILE</span>
              <span className="text-[12px] font-semibold" style={{ color: '#4a5565', width: '20%' }}>STATUS</span>
              <span className="text-[12px] font-semibold text-right" style={{ color: '#4a5565', width: '20%' }}>ACTIONS</span>
            </div>
            {/* Table rows */}
            {LEGAL_DOCUMENTS.map((doc) => (
              <div
                key={doc.type}
                className="flex items-center h-[48px] px-4"
                style={{ borderBottom: '1px solid #f0f0f0' }}
              >
                <span className="text-[12px] font-medium flex-1" style={{ color: '#202124', width: '30%' }}>
                  {doc.type}
                </span>
                <div className="flex items-center gap-1.5 flex-1" style={{ width: '30%' }}>
                  <FileText size={12} style={{ color: '#4a5565' }} />
                  <span className="text-[12px]" style={{ color: '#202124' }}>
                    {doc.file}
                  </span>
                  <span className="text-[10px]" style={{ color: '#9aa0a6' }}>({doc.size})</span>
                </div>
                <div style={{ width: '20%' }}>
                  <span
                    className="text-[10px] font-medium px-2 py-0.5 rounded-[4px]"
                    style={{ background: '#ebf4ee', color: '#065727' }}
                  >
                    {doc.status}
                  </span>
                </div>
                <div className="flex justify-end" style={{ width: '20%' }}>
                  <button className="flex items-center justify-center w-[28px] h-[28px] rounded-[6px]" style={{ background: '#f3f4f6' }}>
                    <Eye size={14} style={{ color: '#4a5565' }} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Terms & Policies sub-section */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[14px] font-bold" style={{ color: '#000000' }}>Terms & Policies</span>
              <button className="flex items-center gap-1">
                <Plus size={14} style={{ color: '#113999' }} />
                <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>Add Policy</span>
              </button>
            </div>
            <div className="flex flex-col gap-[6px]">
              {POLICIES.map((policy) => (
                <div
                  key={policy.name}
                  className="flex items-center justify-between rounded-[8px] px-[10px] py-[10px]"
                  style={{ background: '#ffffff' }}
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[14px] font-medium" style={{ color: '#1a1a1a' }}>{policy.name}</span>
                    <span className="text-[11px]" style={{ color: '#9aa0a6' }}>
                      Last updated: {policy.lastUpdated} · Version {policy.version}
                    </span>
                  </div>
                  <button className="flex items-center justify-center w-[28px] h-[28px] rounded-[6px]" style={{ background: '#f3f4f6' }}>
                    <Eye size={14} style={{ color: '#4a5565' }} />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    );
  }

  // ── Render: Financial & Tax ─────────────────────────────────────────────────

  function renderFinancialContent() {
    return (
      <div className="flex flex-col gap-0 px-4 pb-4">
        <div className="rounded-[8px] p-4" style={{ background: '#fdfdfd' }}>

          {/* Sub-header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-[14px] font-semibold" style={{ color: '#4a5565' }}>Tax & Financial Compliance</span>
            <button className="flex items-center gap-1">
              <Plus size={14} style={{ color: '#113999' }} />
              <span className="text-[14px] font-semibold" style={{ color: '#113999' }}>Add Field</span>
            </button>
          </div>

          {/* Form fields — 2-column grid */}
          <div className="flex flex-col gap-5">

            {/* Row 1: PAN Number | GST/VAT Number */}
            <div className="flex gap-[58px]">
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>PAN Number</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>••••••••23A</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>GST/VAT Number</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>22AAAAA0000A1Z5</span>
                </div>
              </div>
            </div>

            {/* Row 2: Tax Registration Country | Financial Year Start */}
            <div className="flex gap-[58px]">
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Tax Registration Country</span>
                <div className="flex items-center justify-between h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>India</span>
                  <div className="w-[23px] h-[23px] rounded-[3px] flex items-center justify-center flex-shrink-0" style={{ background: '#ebf0f4' }}>
                    <ChevronDown size={12} style={{ color: '#4a5565' }} />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Financial Year Start</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>April</span>
                </div>
              </div>
            </div>

            {/* Row 3: Currency */}
            <div className="flex gap-[58px]">
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Currency</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>INR ₹</span>
                </div>
              </div>
            </div>

            {/* Row 4: Website URL | Email */}
            <div className="flex gap-[58px]">
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Website URL</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>https://www.startuphub.com</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5" style={{ width: 365 }}>
                <span className="text-[12px] font-medium" style={{ color: '#4a5565' }}>Email</span>
                <div className="flex items-center h-[40px] px-3 rounded-[8px]" style={{ border: '1px solid #e2e8f0' }}>
                  <span className="text-[12px] font-medium" style={{ color: '#202124' }}>support@startuphub.com</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // ── Main Render ───────────────────────────────────────────────────────────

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

          {/* CRM */}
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
                <button
                  className="flex items-center h-[37px] pl-8 pr-4 rounded-[6px] w-full text-left hover:bg-white transition-colors"
                  onClick={() => navigate('/crm/leads')}
                >
                  <span className="text-[14px]" style={{ color: '#4a5565' }}>Leads</span>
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

          {/* Settings — ACTIVE */}
          <div style={{ background: '#eef2f7', borderRadius: '10px' }}>
            <button className="flex items-center gap-3 w-full h-[44px] px-4 rounded-[10px] text-left">
              <Settings size={20} style={{ color: '#4a5565' }} />
              <span className="text-[14px]" style={{ color: '#4a5565' }}>Settings</span>
            </button>
          </div>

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
            <span className="text-[12px]" style={{ color: '#7c7c7c' }}>
              Settings / {SETTINGS_NAV.find((s) => s.id === activeSection)?.label ?? 'Settings'}
            </span>
            <span className="text-[20px] font-extrabold" style={{ color: '#0f0f0f' }}>Settings</span>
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

        {/* ═══════════════════════════ SAVE / CANCEL BAR ═══════════════════════════ */}
        <div
          className="flex items-center justify-end px-6 flex-shrink-0"
          style={{ height: 68, background: '#ffffff', borderBottom: '1px solid #e2e8f0' }}
        >
          <div className="flex items-center gap-3">
            <button
              className="flex items-center justify-center rounded-[4px] h-[40px] px-4"
              style={{ background: '#f3f4f6', minWidth: 100 }}
            >
              <span className="text-[14px] font-medium" style={{ color: '#364153' }}>
                Cancel
              </span>
            </button>
            <button
              className="flex items-center justify-center rounded-[4px] h-[40px] px-4"
              style={{ background: '#152856', minWidth: 138 }}
            >
              <span className="text-[14px] font-medium text-white">
                Save Changes
              </span>
            </button>
          </div>
        </div>

        {/* ═══════════════════════════════════ CONTENT ═══════════════════════════════════ */}
        <div
          className="flex-1 overflow-y-auto px-6 py-5 flex gap-4"
          style={{ background: '#f8fafc' }}
        >

          {/* ── LEFT: Settings Navigation Panel ── */}
          <div
            className="bg-white rounded-[12px] flex-shrink-0"
            style={{ width: '272px', padding: '16px' }}
          >
            <div className="flex flex-col">
              {SETTINGS_NAV.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    className="flex items-center gap-3 w-full h-[44px] px-[10px] rounded-[8px] text-left transition-colors"
                    style={{
                      background: isActive ? '#ebf0f4' : 'transparent',
                    }}
                    onClick={() => setActiveSection(item.id)}
                  >
                    <item.Icon size={20} style={{ color: isActive ? '#152856' : '#4a5565' }} />
                    <span
                      className="text-[14px]"
                      style={{
                        color:      isActive ? '#152856' : '#4a5565',
                        fontWeight: isActive ? 600 : 500,
                      }}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── RIGHT: Settings Content Panel ── */}
          <div
            className="bg-white rounded-[12px] flex-1 overflow-y-auto"
            style={{ padding: '40px' }}
          >
            {/* Panel Header */}
            <div className="flex flex-col gap-1 mb-4">
              <span className="text-[18px] font-extrabold" style={{ color: '#000000' }}>
                {SETTINGS_NAV.find((s) => s.id === activeSection)?.label ?? 'Settings'}
              </span>
              {activeSection === 'crm' && (
                <span className="text-[14px]" style={{ color: '#696868' }}>
                  Configure how your CRM manages leads, customers, sales pipelines, automation, and communication.
                </span>
              )}
              {activeSection === 'general' && (
                <span className="text-[14px]" style={{ color: '#696868' }}>
                  Core application preferences and branding
                </span>
              )}
              {activeSection === 'organization' && (
                <span className="text-[14px]" style={{ color: '#696868' }}>
                  Configure organization-wide information and system preferences
                </span>
              )}
              {activeSection === 'roles' && (
                <span className="text-[14px]" style={{ color: '#696868' }}>
                  Configure user roles, permissions, and access control for your team.
                </span>
              )}
              {activeSection === 'pmo' && (
                <span className="text-[14px]" style={{ color: '#696868' }}>
                  Configure project management workflows, milestones, and resource allocation.
                </span>
              )}
              {activeSection === 'quotes' && (
                <span className="text-[14px]" style={{ color: '#696868' }}>
                  Manage quote templates, pricing rules, and approval workflows.
                </span>
              )}
              {activeSection === 'notifications' && (
                <span className="text-[14px]" style={{ color: '#696868' }}>
                  Configure email, push, and in-app notification preferences.
                </span>
              )}
              {activeSection === 'billing' && (
                <span className="text-[14px]" style={{ color: '#696868' }}>
                  Manage your subscription plan, payment methods, and billing history.
                </span>
              )}
              {activeSection === 'security' && (
                <span className="text-[14px]" style={{ color: '#696868' }}>
                  Configure password policies, two-factor authentication, and session management.
                </span>
              )}
              {activeSection === 'data' && (
                <span className="text-[14px]" style={{ color: '#696868' }}>
                  Manage data import/export, backups, and system integrations.
                </span>
              )}
            </div>

            {/* Divider */}
            <div className="mb-4" style={{ borderBottom: '1px solid #e2e8f0' }} />

            {/* CRM Settings Accordion Items */}
            {activeSection === 'crm' && (
              <div className="flex flex-col">
                {CRM_ACCORDION_ITEMS.map((item) => {
                  const isOpen = expandedItems.includes(item.id);
                  return (
                    <div key={item.id}>
                      <button
                        className="flex items-center justify-between w-full rounded-[8px] h-[55px] px-4 text-left hover:bg-gray-50 transition-colors"
                        onClick={() => toggleAccordion(item.id)}
                      >
                        <span className="text-[14px] font-semibold" style={{ color: '#000000' }}>
                          {item.label}
                        </span>
                        <div
                          className="w-[23px] h-[23px] rounded-[3px] flex items-center justify-center flex-shrink-0"
                          style={{ background: '#ebf0f4' }}
                        >
                          <ChevronDown
                            size={12}
                            style={{
                              color: '#4a5565',
                              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.2s',
                            }}
                          />
                        </div>
                      </button>
                      {isOpen && item.id === 'leads' && renderLeadsContent()}
                      {isOpen && item.id === 'tasks' && renderTasksContent()}
                      {isOpen && item.id === 'followups' && renderFollowupsContent()}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Organization Information Accordion Items */}
            {activeSection === 'organization' && (
              <div className="flex flex-col">
                {ORG_ACCORDION_ITEMS.map((item) => {
                  const isOpen = expandedItems.includes(item.id);
                  return (
                    <div key={item.id}>
                      <button
                        className="flex items-center justify-between w-full rounded-[8px] h-[55px] px-4 text-left hover:bg-gray-50 transition-colors"
                        onClick={() => toggleAccordion(item.id)}
                      >
                        <span className="text-[14px] font-semibold" style={{ color: '#000000' }}>
                          {item.label}
                        </span>
                        <div
                          className="w-[23px] h-[23px] rounded-[3px] flex items-center justify-center flex-shrink-0"
                          style={{ background: '#ebf0f4' }}
                        >
                          <ChevronDown
                            size={12}
                            style={{
                              color: '#4a5565',
                              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.2s',
                            }}
                          />
                        </div>
                      </button>
                      {isOpen && item.id === 'company' && renderCompanyContent()}
                      {isOpen && item.id === 'territory' && renderTerritoryContent()}
                      {isOpen && item.id === 'branding' && renderBrandingContent()}
                      {isOpen && item.id === 'contacts' && renderContactsContent()}
                      {isOpen && item.id === 'legal' && renderLegalContent()}
                      {isOpen && item.id === 'financial' && renderFinancialContent()}
                    </div>
                  );
                })}
              </div>
            )}

            {/* General Settings content */}
            {activeSection === 'general' && renderGeneralContent()}

            {/* Placeholder for other sections */}
            {activeSection !== 'crm' && activeSection !== 'general' && activeSection !== 'organization' && (
              <div className="flex items-center justify-center py-16">
                <span className="text-[14px]" style={{ color: '#9aa0a6' }}>
                  Settings content for this section will be available soon.
                </span>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

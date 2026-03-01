import { useState } from 'react';
import {
  X,
  ChevronDown,
  Calendar,
  Clock,
  Upload,
} from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// Interface
// ─────────────────────────────────────────────────────────────────────────────

interface AddLeadModalProps {
  open:    boolean;
  onClose: () => void;
}

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

export default function AddLeadModal({ open, onClose }: AddLeadModalProps) {
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('High');
  const [reminder, setReminder] = useState(false);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.5)' }}
      onClick={onClose}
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
            <span className="text-[18px] font-bold" style={{ color: '#000000' }}>Add Lead</span>
            <button
              className="w-[32px] h-[32px] rounded-full flex items-center justify-center bg-white hover:bg-gray-50 transition-colors"
              onClick={onClose}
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
                    background: priority === level
                      ? level === 'High' ? '#ffefef' : level === 'Medium' ? '#fff8ed' : '#f0f5ff'
                      : '#ffffff',
                    color: priority === level
                      ? level === 'High' ? '#ce0606' : level === 'Medium' ? '#ed9f32' : '#074adb'
                      : '#202124',
                    borderRight: level !== 'High' ? '1px solid #e2e8f0' : 'none',
                  }}
                  onClick={() => setPriority(level)}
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
                  onClick={() => setReminder(!reminder)}
                >
                  <div
                    className="w-full h-full rounded-[42px] transition-colors"
                    style={{ background: reminder ? '#152856' : '#818fa5' }}
                  />
                  <div
                    className="absolute top-[1px] rounded-full transition-all"
                    style={{
                      width: '11px',
                      height: '11px',
                      background: reminder ? '#ffffff' : '#dfdfdf',
                      left: reminder ? '14px' : '1px',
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
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="h-[40px] px-6 rounded-[4px] text-[14px] font-medium"
            style={{ background: '#152856', color: '#ffffff' }}
            onClick={onClose}
          >
            Add Lead
          </button>
        </div>
      </div>
    </div>
  );
}

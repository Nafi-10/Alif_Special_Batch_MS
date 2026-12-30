import React, { useState } from 'react';
import { Inbox, Plus, Trash2 } from 'lucide-react';
import { ASSETS } from '@/src/data/mockData';
import {
  Avatar,
  Button,
  Card,
  Checkbox,
  ConfirmDialog,
  EmptyState,
  FileUpload,
  Input,
  PageHeader,
  RadioOption,
  SearchInput,
  Select,
  SkeletonLine,
  StatCard,
  StatusLabel,
  Stepper,
  Switch,
  Tabs,
  Tooltip,
} from '@/src/components/ui/Primitives';

const COLOR_TOKENS = [
  { name: 'Primary Background', hex: '#0A1F22', token: '--bg-primary' },
  { name: 'Secondary Background', hex: '#0A1216', token: '--bg-secondary' },
  { name: 'Card Surface', hex: '#0C272A', token: '--bg-card' },
  { name: 'Primary Accent', hex: '#7BD7CA', token: '--accent-primary' },
  { name: 'Secondary Accent', hex: '#3BDFDE', token: '--accent-secondary' },
  { name: 'Border Brand', hex: '#218688', token: '--border-primary' },
  { name: 'Primary Text', hex: '#F2F7F9', token: '--text-primary' },
  { name: 'Secondary Text', hex: '#B6D0C7', token: '--text-secondary' },
  { name: 'Success', hex: '#35B88A', token: '--status-success' },
  { name: 'Warning', hex: '#E7AD52', token: '--status-warning' },
  { name: 'Error', hex: '#E36D73', token: '--status-error' },
  { name: 'Info', hex: '#63A9E8', token: '--status-info' },
];

export const DesignSystemView: React.FC<{ onToast: (title: string, desc?: string) => void }> = ({
  onToast,
}) => {
  const [check, setCheck] = useState(true);
  const [sw, setSw] = useState(true);
  const [radio, setRadio] = useState('hybrid');
  const [seg, setSeg] = useState('monthly');
  const [step, setStep] = useState(1);
  const [search, setSearch] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Shikhon ERP Design System"
        description="Living reference of color tokens, bilingual typography (English & Bangla), spacing, elevation, and reusable enterprise UI components."
        actions={
          <Button variant="primary" onClick={() => onToast('Toast notification', 'Component feedback verified.')}>
            Trigger Toast
          </Button>
        }
      />

      {/* Colors */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F2F7F9]">01. Color Tokens</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          {COLOR_TOKENS.map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => onToast('Token copied', `${c.token}: ${c.hex}`)}
              className="text-left bg-[#0C272A] border border-[#218688]/30 rounded-lg overflow-hidden hover:border-[#7BD7CA] transition-surface cursor-pointer"
            >
              <div className="h-14 w-full border-b border-[#218688]/20" style={{ backgroundColor: c.hex }} />
              <div className="p-2.5">
                <div className="text-xs font-medium text-[#F2F7F9] truncate">{c.name}</div>
                <div className="text-[11px] font-mono text-[#7E9F97] mt-0.5">{c.hex}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F2F7F9]">02. Typography (EN + বাংলা)</h2>
        <Card className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="text-[28px] font-semibold tracking-tight leading-tight">
              Page Title — 28px Plus Jakarta Sans
            </div>
            <div className="text-[20px] font-semibold">Section Heading — 20px SemiBold</div>
            <div className="text-[15px] font-semibold">Card Title — 15px SemiBold</div>
            <div className="text-[13px] text-[#B6D0C7]">
              Body prose — 13px with generous contrast on deep teal surfaces for dense ERP workflows.
            </div>
            <div className="text-sm font-mono tabular-nums text-[#7BD7CA]">
              Tabular Numbers: ৳28,45,000 · ৳25,000 · 91.4% · +880 1712-345678
            </div>
          </div>
          <div className="space-y-3 lang-bn border-t lg:border-t-0 lg:border-l border-[#218688]/25 pt-4 lg:pt-0 lg:pl-6">
            <div className="text-[28px] font-semibold leading-tight">
              ভর্তি কোচিং ড্যাশবোর্ড — হিন্দ শিলিগুড়ি
            </div>
            <div className="text-[18px] font-semibold">মাসিক আয় ও উপস্থিতি বিশ্লেষণ</div>
            <div className="text-[13px] text-[#B6D0C7]">
              বাংলা ও ইংরেজি উভয় ভাষার লেবেল একই লেআউটে ভেঙে না গিয়ে সামঞ্জস্যপূর্ণভাবে প্রদর্শিত হয়।
            </div>
            <div className="text-sm tabular-nums text-[#7BD7CA]">
              ঢাকা শাখা · খুলনা শাখা · রাজশাহী শাখা · ৳১২,৫০০
            </div>
          </div>
        </Card>
      </section>

      {/* Buttons & States */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F2F7F9]">03. Buttons & Interaction States</h2>
        <Card className="flex flex-wrap items-center gap-3">
          <Button variant="primary" leftIcon={<Plus className="h-4 w-4" />}>Primary Action</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger" leftIcon={<Trash2 className="h-4 w-4" />}>Danger</Button>
          <Button variant="primary" loading>Loading</Button>
          <Button variant="secondary" disabled>Disabled</Button>
          <Tooltip text="Contextual tooltip on hover">
            <Button variant="outline" size="sm">Hover Tooltip</Button>
          </Tooltip>
        </Card>
      </section>

      {/* Form Controls */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F2F7F9]">04. Inputs, Selection & Controls</h2>
        <Card className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <Input label="Default Input" placeholder="Enter student name..." />
          <Input label="Validation Error" defaultValue="01712" error="Use +880 17XX-XXXXXX format" />
          <Select
            label="Select Dropdown"
            options={[
              { value: 'dhk', label: 'Dhaka Branch' },
              { value: 'khl', label: 'Khulna Branch' },
              { value: 'raj', label: 'Rajshahi Branch' },
            ]}
          />
          <SearchInput value={search} onChange={setSearch} placeholder="Search roll or name..." />
          <div className="flex flex-col gap-2.5">
            <Checkbox checked={check} onChange={setCheck} label="Checkbox control" />
            <Switch checked={sw} onChange={setSw} label="Enable SMS alerts" />
          </div>
          <div className="flex flex-col gap-2">
            <RadioOption checked={radio === 'physical'} onSelect={() => setRadio('physical')} label="Physical Classroom" />
            <RadioOption checked={radio === 'hybrid'} onSelect={() => setRadio('hybrid')} label="Hybrid (Campus + Live)" />
          </div>
        </Card>
      </section>

      {/* Status, Tabs, Stepper, Avatars */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F2F7F9]">05. Status, Tabs, Stepper & Avatars</h2>
        <Card className="space-y-5">
          <div className="flex flex-wrap items-center gap-4">
            <StatusLabel label="Active / Paid" tone="success" subtleBox />
            <StatusLabel label="Needs Review" tone="warning" subtleBox />
            <StatusLabel label="Due Overdue" tone="error" subtleBox />
            <StatusLabel label="Scheduled" tone="info" subtleBox />
            <StatusLabel label="Live Session" tone="accent" subtleBox />
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Tabs
              variant="segmented"
              activeId={seg}
              onChange={setSeg}
              items={[
                { id: 'daily', label: 'Daily' },
                { id: 'monthly', label: 'Monthly' },
                { id: 'annual', label: 'Annual' },
              ]}
            />
            <div className="flex items-center gap-2.5">
              <Avatar name="Rafiqul Islam" src={ASSETS.avatarAdmin} size="md" />
              <Avatar name="Dr. Farhana Yasmin" src={ASSETS.avatarTeacher} size="md" />
              <Avatar name="Mir Shakib" src={ASSETS.avatarStudent} size="md" />
              <Avatar name="Nusrat Jahan" size="md" />
            </div>
          </div>
          <Stepper steps={['Basic Info', 'Pattern', 'Questions', 'Schedule', 'Publish']} current={step} onSelect={setStep} />
        </Card>
      </section>

      {/* KPI, Upload, Empty State, Skeleton, Confirm */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#F2F7F9]">06. Data States, Upload & Dialogs</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="space-y-3">
            <StatCard label="Sample Stat Card" value="৳25,000" delta="+12.4%" deltaTone="positive" hint="Tabular numeral alignment" />
            <FileUpload
              title="File Upload Dropzone"
              subtitle="CSV, TIFF, PDF up to 25MB"
              onFileSelected={(f) => onToast('File selected', f)}
            />
          </div>
          <EmptyState
            icon={<Inbox className="h-5 w-5" />}
            title="Empty State Pattern"
            description="Clear guidance when no filtered rows or records exist yet."
            action={
              <Button size="sm" variant="primary" onClick={() => setConfirmOpen(true)}>
                Open Confirm Dialog
              </Button>
            }
          />
          <Card className="space-y-3">
            <div className="text-xs font-medium text-[#B6D0C7]">Loading Skeleton Pattern</div>
            <SkeletonLine className="h-5 w-1/2" />
            <SkeletonLine className="h-4 w-full" />
            <SkeletonLine className="h-4 w-5/6" />
            <SkeletonLine className="h-9 w-1/3" />
          </Card>
        </div>
      </section>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => onToast('Confirmed', 'Action executed cleanly.')}
        title="Confirm Action"
        message="This dialog exemplifies our standard confirmation modal with clear primary and cancel hierarchy."
        confirmLabel="Proceed"
      />
    </div>
  );
};

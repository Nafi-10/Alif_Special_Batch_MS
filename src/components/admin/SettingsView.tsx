import React, { useState } from 'react';
import { BRANCHES } from '@/src/data/mockData';
import {
  Button,
  Card,
  Checkbox,
  Input,
  PageHeader,
  Select,
  StatusLabel,
  Switch,
  Tabs,
} from '@/src/components/ui/Primitives';

const USERS = [
  { name: 'Rafiqul Islam', email: 'director@shikhon.edu.bd', role: 'Super Admin', branches: 'All Branches', status: 'Active' },
  { name: 'Mahmudul Hasan', email: 'khulna.mgr@shikhon.edu.bd', role: 'Branch Manager', branches: 'Khulna Branch', status: 'Active' },
  { name: 'Dr. Farhana Yasmin', email: 'farhana@shikhon.edu.bd', role: 'Senior Faculty', branches: 'Dhaka, Online', status: 'Active' },
  { name: 'Salma Khatun', email: 'accounts@shikhon.edu.bd', role: 'Accounts Officer', branches: 'All Branches', status: 'Active' },
];

const AUDIT_LOGS = [
  { time: '2026-12-26 11:42', actor: 'Rafiqul Islam', action: 'Published GST Full Syllabus Mock 06 merit list', scope: 'All Branches' },
  { time: '2026-12-26 10:15', actor: 'Salma Khatun', action: 'Recorded payment MR-26-8842 (৳10,000 bKash)', scope: 'Dhaka Branch' },
  { time: '2026-12-25 18:09', actor: 'Mahmudul Hasan', action: 'Updated room allocation for DU Alpha K1', scope: 'Khulna Branch' },
  { time: '2026-12-25 14:22', actor: 'Dr. Farhana Yasmin', action: 'Approved OMR batch DMC_M2_SHEET_0041', scope: 'Dhaka Branch' },
];

export const SettingsView: React.FC<{ onToast: (title: string, desc?: string) => void }> = ({
  onToast,
}) => {
  const [tab, setTab] = useState('users');
  const [autoSms, setAutoSms] = useState(true);
  const [negativeMarkDefault, setNegativeMarkDefault] = useState(true);
  const [guardianReceipts, setGuardianReceipts] = useState(true);

  return (
    <div className="space-y-6">
      <PageHeader
        title="System Settings"
        description="Manage role-based permissions, branch access policies, academic preferences, notifications, and audit logs."
        actions={
          <Button
            variant="primary"
            onClick={() => onToast('Preferences saved', 'System configuration updated.')}
          >
            Save Settings
          </Button>
        }
      />

      <Tabs
        activeId={tab}
        onChange={setTab}
        items={[
          { id: 'users', label: 'Users & Roles' },
          { id: 'academic', label: 'Academic & Branch Access' },
          { id: 'notifications', label: 'Notifications' },
          { id: 'audit', label: 'Audit Logs' },
        ]}
      />

      {tab === 'users' && (
        <Card padding="none" className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="bg-[#0A1216] border-b border-[#218688]/25 text-[11px] text-[#B6D0C7]">
              <tr>
                <th className="px-5 py-2.5">User</th>
                <th className="px-5 py-2.5">Role</th>
                <th className="px-5 py-2.5">Branch Scope</th>
                <th className="px-5 py-2.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#218688]/18">
              {USERS.map((u) => (
                <tr key={u.email}>
                  <td className="px-5 py-3">
                    <div className="font-medium text-[#F2F7F9]">{u.name}</div>
                    <div className="text-[11px] text-[#7E9F97]">{u.email}</div>
                  </td>
                  <td className="px-5 py-3 text-xs text-[#7BD7CA]">{u.role}</td>
                  <td className="px-5 py-3 text-xs text-[#B6D0C7]">{u.branches}</td>
                  <td className="px-5 py-3 text-right">
                    <StatusLabel label={u.status} tone="success" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === 'academic' && (
        <Card className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Input label="Organization Name" defaultValue="Shikhon University Admission Coaching" />
            <Select
              label="Active Academic Session"
              defaultValue="2025-26"
              options={[
                { value: '2025-26', label: '2025–2026 Admission Cycle' },
                { value: '2026-27', label: '2026–2027 (Upcoming)' },
              ]}
            />
            <Switch
              checked={negativeMarkDefault}
              onChange={setNegativeMarkDefault}
              label="Enable −0.25 negative marking default for MCQ exams"
            />
          </div>
          <div className="space-y-3">
            <div className="text-xs font-medium text-[#B6D0C7]">Enabled Branches for Enrollment</div>
            {BRANCHES.map((b) => (
              <div key={b.id}>
                <Checkbox checked onChange={() => onToast('Branch access updated', b.name)} label={`${b.name} (${b.area})`} />
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'notifications' && (
        <Card className="space-y-4 max-w-2xl">
          <Switch
            checked={autoSms}
            onChange={setAutoSms}
            label="Automatic SMS alert to guardians for absent students"
          />
          <Switch
            checked={guardianReceipts}
            onChange={setGuardianReceipts}
            label="Send digital BDT money receipt link after every payment"
          />
          <div className="pt-2">
            <Input label="Approved SMS Masking Sender ID" defaultValue="SHIKHON" />
          </div>
        </Card>
      )}

      {tab === 'audit' && (
        <Card padding="none" className="divide-y divide-[#218688]/20">
          {AUDIT_LOGS.map((l, i) => (
            <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3 text-xs">
              <div>
                <span className="font-medium text-[#F2F7F9]">{l.actor}</span>
                <span className="text-[#B6D0C7]"> — {l.action}</span>
              </div>
              <div className="text-[#7E9F97] tabular-nums whitespace-nowrap">
                {l.scope} · {l.time}
              </div>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
};

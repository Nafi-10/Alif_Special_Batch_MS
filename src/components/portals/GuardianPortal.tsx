import React, { useState } from 'react';
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Phone, Printer, Send } from 'lucide-react';
import {
  ASSETS,
  CLASS_SESSIONS,
  INVOICES,
  NOTICES,
  STUDENTS,
  formatBDT,
} from '@/src/data/mockData';
import { InvoiceRecord } from '@/src/types/erp';
import {
  Avatar,
  Button,
  Card,
  Input,
  PageHeader,
  StatCard,
  StatusLabel,
} from '@/src/components/ui/Primitives';

const WARDS = [STUDENTS[0], STUDENTS[1]]; // Mir Shakib & Nusrat Jahan

const TREND = [
  { exam: 'MT-04', score: 78 },
  { exam: 'MT-05', score: 81 },
  { exam: 'MT-06', score: 79 },
  { exam: 'MT-07', score: 83 },
  { exam: 'MT-08', score: 84.5 },
];

export const GuardianPortal: React.FC<{
  route: string;
  onOpenReceipt: (invoice: InvoiceRecord) => void;
  onToast: (title: string, desc?: string) => void;
}> = ({ route, onOpenReceipt, onToast }) => {
  const [wardIdx, setWardIdx] = useState(0);
  const ward = WARDS[wardIdx];
  const [message, setMessage] = useState('');

  const wardSwitcher = (
    <div className="inline-flex items-center gap-1 p-1 rounded-md bg-[#0A1216] border border-[#218688]/30">
      {WARDS.map((w, i) => (
        <button
          key={w.id}
          type="button"
          onClick={() => setWardIdx(i)}
          className={`h-7 px-3 rounded text-xs font-medium cursor-pointer transition-surface whitespace-nowrap ${
            i === wardIdx
              ? 'bg-[#0C272A] text-[#7BD7CA] border border-[#218688]/50'
              : 'text-[#B6D0C7] hover:text-[#F2F7F9] border border-transparent'
          }`}
        >
          {w.name}
        </button>
      ))}
    </div>
  );

  if (route === 'g-attendance') {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Attendance History"
          description={`Verified classroom & online presence for ${ward.name}.`}
          actions={wardSwitcher}
        />
        <Card padding="none" className="divide-y divide-[#218688]/20">
          {[
            { date: '26 Dec 2026', subject: 'Physics — Wheatstone Bridge', mode: 'Hybrid', status: 'Present' },
            { date: '24 Dec 2026', subject: 'Higher Math — Calculus', mode: 'Physical', status: 'Present' },
            { date: '22 Dec 2026', subject: 'Chemistry — Organic SN1/SN2', mode: 'Hybrid', status: 'Present' },
            { date: '19 Dec 2026', subject: 'Physics — Optics Revision', mode: 'Online', status: 'Late' },
          ].map((a) => (
            <div key={a.date} className="px-5 py-3.5 flex items-center justify-between text-xs">
              <div>
                <div className="font-medium text-[#F2F7F9]">{a.subject}</div>
                <div className="text-[#7E9F97] tabular-nums">{a.date} · {a.mode}</div>
              </div>
              <StatusLabel label={a.status} tone={a.status === 'Present' ? 'success' : 'warning'} />
            </div>
          ))}
        </Card>
      </div>
    );
  }

  if (route === 'g-exams') {
    return (
      <div className="space-y-6">
        <PageHeader title="Exam Performance" description={`Model test trend for ${ward.name}.`} actions={wardSwitcher} />
        <Card>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TREND}>
                <XAxis dataKey="exam" stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis domain={[65, 100]} stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0A1216', border: '1px solid #218688', fontSize: '12px' }} />
                <Line type="monotone" dataKey="score" stroke="#7BD7CA" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    );
  }

  if (route === 'g-payments') {
    return (
      <div className="space-y-6">
        <PageHeader title="Fee Payments & Receipts" description={`Official BDT ledger for ${ward.name}.`} actions={wardSwitcher} />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <StatCard label="Total Fee" value={formatBDT(ward.totalFee)} />
          <StatCard label="Paid" value={formatBDT(ward.paidFee)} deltaTone="positive" />
          <StatCard label="Balance Due" value={formatBDT(ward.dueFee)} deltaTone={ward.dueFee > 0 ? 'negative' : 'positive'} />
        </div>
        <div className="space-y-3">
          {INVOICES.slice(0, 2).map((inv) => (
            <Card key={inv.id} className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono text-xs text-[#7BD7CA]">{inv.receiptNo}</div>
                <div className="text-[13px] font-medium text-[#F2F7F9]">{inv.installment}</div>
                <div className="text-[11px] text-[#7E9F97]">{inv.date} · {inv.method}</div>
              </div>
              <Button size="sm" variant="secondary" leftIcon={<Printer className="h-3.5 w-3.5" />} onClick={() => onOpenReceipt(inv)}>
                Download Receipt
              </Button>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 'g-routine') {
    return (
      <div className="space-y-6">
        <PageHeader title="Class Routine" description={`Weekly sessions for ${ward.batch}.`} actions={wardSwitcher} />
        <div className="space-y-3">
          {CLASS_SESSIONS.slice(0, 4).map((s) => (
            <Card key={s.id} className="flex justify-between items-center gap-3 text-xs">
              <div>
                <div className="font-medium text-[#F2F7F9]">{s.subject} — {s.topic}</div>
                <div className="text-[#7E9F97] tabular-nums">{s.day} · {s.time} · {s.mode}</div>
              </div>
              <span className="text-[#B6D0C7]">{s.teacher}</span>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 'g-notices') {
    return (
      <div className="space-y-6">
        <PageHeader title="Notifications & Notices" />
        <div className="space-y-3">
          {NOTICES.map((n) => (
            <Card key={n.id} className="space-y-1">
              <div className="text-[14px] font-semibold text-[#F2F7F9]">{n.title}</div>
              <div className="text-xs text-[#7E9F97]">{n.date}</div>
              <p className="text-xs text-[#B6D0C7]">{n.body}</p>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 'g-contact') {
    return (
      <div className="space-y-6">
        <PageHeader title="Contact Coaching Center" description="Reach branch coordinator or academic counselor directly." />
        <Card className="max-w-xl space-y-4">
          <div className="flex items-center gap-2.5 text-xs text-[#B6D0C7] tabular-nums">
            <Phone className="h-4 w-4 text-[#7BD7CA]" />
            <span>{ward.branchName} Helpdesk: +880 1711-223344 (9 AM – 8 PM)</span>
          </div>
          <Input label="Subject" placeholder="e.g. Request for academic progress call" />
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-[#B6D0C7]">Message</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your query regarding attendance, exams, or fees..."
              className="w-full p-3 rounded-md bg-[#0A1216] border border-[#218688]/35 text-[13px] text-[#F2F7F9] focus:border-[#7BD7CA] focus:outline-none"
            />
          </div>
          <Button
            variant="primary"
            leftIcon={<Send className="h-4 w-4" />}
            onClick={() => {
              setMessage('');
              onToast('Message sent', 'Branch coordinator will respond within 2 business hours.');
            }}
          >
            Send Message
          </Button>
        </Card>
      </div>
    );
  }

  if (route === 'g-profile') {
    return (
      <div className="space-y-6">
        <PageHeader title="Linked Student Profile" actions={wardSwitcher} />
        <Card className="flex flex-col sm:flex-row items-start sm:items-center gap-5 max-w-2xl">
          <Avatar name={ward.name} src={wardIdx === 0 ? ASSETS.avatarStudent : undefined} size="xl" />
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[#F2F7F9]">
              {ward.name} ({ward.nameBn})
            </h2>
            <div className="text-xs text-[#7BD7CA] font-mono">{ward.roll} · {ward.course}</div>
            <div className="text-xs text-[#B6D0C7]">{ward.college}</div>
            <div className="text-xs text-[#7E9F97] tabular-nums">{ward.branchName} · Batch {ward.batch}</div>
          </div>
        </Card>
      </div>
    );
  }

  /* Guardian Overview */
  return (
    <div className="space-y-6">
      <PageHeader
        title="Guardian Dashboard"
        description="Clear, real-time overview limited to your linked students only."
        actions={wardSwitcher}
      />

      <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar name={ward.name} src={wardIdx === 0 ? ASSETS.avatarStudent : undefined} size="lg" />
          <div>
            <h2 className="text-lg font-semibold text-[#F2F7F9]">{ward.name}</h2>
            <div className="text-xs text-[#B6D0C7] tabular-nums">
              {ward.course} · {ward.batch} · Roll {ward.roll}
            </div>
          </div>
        </div>
        <StatusLabel label="Active Enrollment" tone="success" subtleBox />
      </Card>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Attendance Rate" value={`${ward.attendanceRate}%`} deltaTone="positive" />
        <StatCard label="Latest Avg Score" value={`${ward.avgExamScore}%`} delta={`Rank #${ward.meritRank}`} />
        <StatCard label="Fee Status" value={ward.dueFee > 0 ? formatBDT(ward.dueFee) : 'Paid'} deltaTone={ward.dueFee > 0 ? 'negative' : 'positive'} hint={ward.dueFee > 0 ? 'Due 30 Dec 2026' : 'All installments cleared'} />
        <StatCard label="Next Exam" value="28 Dec" hint="Physical MCQ · Chemistry" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-sm font-semibold text-[#F2F7F9] mb-4">Recent Examination Trend</h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TREND}>
                <XAxis dataKey="exam" stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis domain={[65, 100]} stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0A1216', border: '1px solid #218688', fontSize: '12px' }} />
                <Line type="monotone" dataKey="score" stroke="#7BD7CA" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card padding="none">
          <div className="px-5 py-4 border-b border-[#218688]/25 text-sm font-semibold text-[#F2F7F9]">
            Important Notices
          </div>
          <div className="divide-y divide-[#218688]/18">
            {NOTICES.slice(0, 3).map((n) => (
              <div key={n.id} className="px-5 py-3.5 text-xs">
                <div className="font-medium text-[#F2F7F9]">{n.title}</div>
                <div className="text-[#7E9F97] mt-0.5">{n.date}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

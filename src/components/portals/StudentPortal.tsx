import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BookOpen, FileText, Play, Video } from 'lucide-react';
import {
  ASSETS,
  CLASS_SESSIONS,
  EXAMS,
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
  PageHeader,
  StatCard,
  StatusLabel,
} from '@/src/components/ui/Primitives';

const SUBJECT_PERF = [
  { subject: 'Physics', score: 86 },
  { subject: 'Higher Math', score: 82 },
  { subject: 'Chemistry', score: 79 },
  { subject: 'English', score: 88 },
  { subject: 'Biology', score: 74 },
];

export const StudentPortal: React.FC<{
  route: string;
  onNavigate: (route: string) => void;
  onLaunchMcq: (title?: string) => void;
  onOpenReceipt: (invoice: InvoiceRecord) => void;
  onToast: (title: string, desc?: string) => void;
}> = ({ route, onNavigate, onLaunchMcq, onOpenReceipt, onToast }) => {
  const me = STUDENTS[0]; // Mir Shakib

  if (route === 's-exams') {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Online Exams & Practice Tests"
          description="Take timed model tests with negative marking and instant solution review."
        />
        <div className="space-y-3">
          {EXAMS.map((ex) => (
            <Card key={ex.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono text-[#7BD7CA]">{ex.code}</span>
                  <span className="text-[#218688]">·</span>
                  <span className="text-[#B6D0C7]">{ex.type}</span>
                </div>
                <h3 className="text-[15px] font-semibold text-[#F2F7F9] mt-0.5">{ex.title}</h3>
                <div className="text-xs text-[#7E9F97] tabular-nums">
                  {ex.date} · {ex.durationMin} min · {ex.totalMarks} marks (−{ex.negativeMark})
                </div>
              </div>
              <Button
                variant={ex.status === 'Live' ? 'primary' : 'outline'}
                leftIcon={<Play className="h-3.5 w-3.5" />}
                onClick={() => onLaunchMcq(ex.title)}
              >
                {ex.status === 'Live' ? 'Start Live Exam' : 'Practice Now'}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 's-results') {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Results & Subject Analytics"
          description="Track chapter-wise mastery, model test trends, and negative-mark accuracy."
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <StatCard label="Average Score" value="84.5%" delta="+3.2%" deltaTone="positive" />
          <StatCard label="Central Merit Rank" value={`#${me.meritRank}`} hint="Of 740 candidates" />
          <StatCard label="Accuracy Rate" value="89.1%" />
          <StatCard label="Exams Completed" value="14" />
        </div>
        <Card>
          <h2 className="text-sm font-semibold text-[#F2F7F9] mb-4">Subject-wise Performance (%)</h2>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SUBJECT_PERF}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(33,134,136,0.18)" vertical={false} />
                <XAxis dataKey="subject" stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis domain={[0, 100]} stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0A1216', border: '1px solid #218688', fontSize: '12px' }} />
                <Bar dataKey="score" fill="#7BD7CA" radius={[4, 4, 0, 0]} name="Score %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    );
  }

  if (route === 's-merit') {
    return (
      <div className="space-y-6">
        <PageHeader title="Merit Ranking" description="Top performers in Engineering Admission 2025–26." />
        <Card padding="none" className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="bg-[#0A1216] border-b border-[#218688]/25 text-[11px] text-[#B6D0C7]">
              <tr>
                <th className="px-5 py-2.5">Rank</th>
                <th className="px-5 py-2.5">Student</th>
                <th className="px-5 py-2.5">Branch</th>
                <th className="px-5 py-2.5 text-right">Avg Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#218688]/18">
              {[...STUDENTS]
                .sort((a, b) => a.meritRank - b.meritRank)
                .slice(0, 8)
                .map((s) => (
                  <tr key={s.id} className={s.id === me.id ? 'bg-[#7BD7CA]/10' : ''}>
                    <td className="px-5 py-3 font-mono text-[#7BD7CA] font-semibold tabular-nums">
                      #{s.meritRank}
                    </td>
                    <td className="px-5 py-3 font-medium text-[#F2F7F9]">
                      {s.name} {s.id === me.id && <span className="text-[11px] text-[#7BD7CA]">(You)</span>}
                    </td>
                    <td className="px-5 py-3 text-xs text-[#7E9F97]">{s.branchName}</td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums">{s.avgExamScore}%</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </Card>
      </div>
    );
  }

  if (route === 's-routine' || route === 's-online-classes') {
    return (
      <div className="space-y-6">
        <PageHeader
          title={route === 's-online-classes' ? 'Live Online Classes' : 'Class Routine'}
          description="BUET Prime A1 · Hybrid & Online schedule"
        />
        <div className="space-y-3">
          {CLASS_SESSIONS.map((s) => (
            <Card key={s.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="font-mono text-xs text-[#7BD7CA] tabular-nums">
                  {s.day} · {s.time} – {s.endTime} · {s.mode}
                </div>
                <div className="text-[14px] font-semibold text-[#F2F7F9] mt-0.5">{s.topic}</div>
                <div className="text-xs text-[#7E9F97]">{s.teacher} · {s.roomOrLink}</div>
              </div>
              <Button
                size="sm"
                variant={s.mode === 'Online' || s.mode === 'Hybrid' ? 'primary' : 'secondary'}
                leftIcon={<Video className="h-3.5 w-3.5" />}
                onClick={() => onToast('Joining stream', `Connecting to ${s.subject} live classroom.`)}
              >
                {s.mode === 'Physical' ? 'Room Details' : 'Join Class'}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 's-courses' || route === 's-materials' || route === 's-assignments') {
    return (
      <div className="space-y-6">
        <PageHeader
          title={
            route === 's-courses'
              ? 'My Courses & Batches'
              : route === 's-assignments'
              ? 'Assignments'
              : 'Study Materials & Video Lectures'
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: 'Current Electricity — Full Lecture & Video', meta: 'Physics · 1h 42m · PDF attached' },
            { title: 'Wheatstone Bridge Practice Sheet (30 MCQ)', meta: 'Physics · Due 29 Dec 2026' },
            { title: 'Organic Mechanisms Master Notes', meta: 'Chemistry · 24 pages' },
            { title: 'Integration by Parts Worked Set', meta: 'Higher Math · 1h 18m recorded' },
          ].map((item) => (
            <Card key={item.title} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-9 w-9 rounded-md bg-[#0A1216] border border-[#218688]/30 flex items-center justify-center shrink-0">
                  {item.meta.includes('m ') ? (
                    <Video className="h-4 w-4 text-[#7BD7CA]" />
                  ) : (
                    <FileText className="h-4 w-4 text-[#7BD7CA]" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-[#F2F7F9] truncate">{item.title}</div>
                  <div className="text-[11px] text-[#7E9F97]">{item.meta}</div>
                </div>
              </div>
              <Button size="sm" variant="ghost" onClick={() => onToast('Opened', item.title)}>
                Open
              </Button>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 's-payments') {
    return (
      <div className="space-y-6">
        <PageHeader title="Payment History" description="Download official BDT money receipts." />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <StatCard label="Total Course Fee" value={formatBDT(me.totalFee)} />
          <StatCard label="Total Paid" value={formatBDT(me.paidFee)} deltaTone="positive" />
          <StatCard label="Remaining Due" value={formatBDT(me.dueFee)} deltaTone="negative" />
        </div>
        <div className="space-y-3">
          {INVOICES.slice(0, 3).map((inv) => (
            <Card key={inv.id} className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono text-xs text-[#7BD7CA] tabular-nums">{inv.receiptNo}</div>
                <div className="text-[13px] font-medium text-[#F2F7F9]">{inv.installment}</div>
                <div className="text-[11px] text-[#7E9F97]">{inv.date} · {inv.method}</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm tabular-nums">{formatBDT(inv.paidAmount)}</span>
                <Button size="sm" variant="secondary" onClick={() => onOpenReceipt(inv)}>
                  Receipt
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 's-notices') {
    return (
      <div className="space-y-6">
        <PageHeader title="Notices" />
        <div className="space-y-3">
          {NOTICES.map((n) => (
            <Card key={n.id} className="space-y-1.5">
              <div className="text-[14px] font-semibold text-[#F2F7F9]">{n.title}</div>
              <div className="text-xs text-[#7E9F97]">{n.date}</div>
              <p className="text-xs text-[#B6D0C7]">{n.body}</p>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 's-profile') {
    return (
      <div className="space-y-6">
        <PageHeader title="Student Profile" />
        <Card className="flex flex-col sm:flex-row items-start sm:items-center gap-5 max-w-2xl">
          <Avatar name={me.name} src={ASSETS.avatarStudent} size="xl" />
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[#F2F7F9]">
              {me.name} ({me.nameBn})
            </h2>
            <div className="text-xs text-[#7BD7CA] font-mono tabular-nums">
              {me.roll} · {me.batch}
            </div>
            <div className="text-xs text-[#B6D0C7]">{me.college}</div>
            <div className="text-xs text-[#7E9F97] tabular-nums">
              SSC {me.sscGpa.toFixed(2)} · HSC {me.hscGpa.toFixed(2)} · {me.phone}
            </div>
          </div>
        </Card>
      </div>
    );
  }

  /* Student Dashboard (Mobile-first crisp layout) */
  return (
    <div className="space-y-6">
      <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0C272A]">
        <div className="flex items-center gap-4">
          <Avatar name={me.name} src={ASSETS.avatarStudent} size="xl" />
          <div>
            <div className="text-xs text-[#7BD7CA]">Engineering Admission · BUET Prime A1</div>
            <h1 className="text-2xl font-semibold text-[#F2F7F9] mt-0.5">Welcome back, {me.name}</h1>
            <p className="text-xs text-[#B6D0C7] mt-0.5 tabular-nums">
              Roll {me.roll} · Dhaka Branch · Merit Rank #{me.meritRank}
            </p>
          </div>
        </div>
        <Button
          variant="primary"
          leftIcon={<Play className="h-4 w-4" />}
          onClick={() => onLaunchMcq('Engineering Weekly Model Test 08')}
        >
          Start Live Exam
        </Button>
      </Card>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Attendance" value={`${me.attendanceRate}%`} deltaTone="positive" delta="On track" />
        <StatCard label="Average Score" value={`${me.avgExamScore}%`} delta="#12 rank" deltaTone="positive" />
        <StatCard label="Outstanding Fee" value={formatBDT(me.dueFee)} deltaTone="negative" hint="Due 30 Dec" />
        <StatCard label="Course Progress" value="68%" hint="42 of 62 lectures" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card padding="none">
          <div className="px-5 py-4 border-b border-[#218688]/25 flex justify-between items-center">
            <h2 className="text-sm font-semibold text-[#F2F7F9]">Upcoming Classes</h2>
            <button
              type="button"
              onClick={() => onNavigate('s-routine')}
              className="text-xs text-[#7BD7CA] hover:underline cursor-pointer"
            >
              Full routine
            </button>
          </div>
          <div className="divide-y divide-[#218688]/18">
            {CLASS_SESSIONS.slice(0, 3).map((s) => (
              <div key={s.id} className="px-5 py-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-[#F2F7F9] truncate">{s.topic}</div>
                  <div className="text-[11px] text-[#7E9F97] tabular-nums">
                    {s.time} · {s.subject} · {s.mode}
                  </div>
                </div>
                <StatusLabel label={s.status} tone={s.status === 'Live Now' ? 'accent' : 'info'} />
              </div>
            ))}
          </div>
        </Card>

        <Card padding="none">
          <div className="px-5 py-4 border-b border-[#218688]/25 flex justify-between items-center">
            <h2 className="text-sm font-semibold text-[#F2F7F9]">Study Recommendations</h2>
            <BookOpen className="h-4 w-4 text-[#7BD7CA]" />
          </div>
          <div className="divide-y divide-[#218688]/18 text-xs">
            {[
              { title: 'Revise Wheatstone Bridge numerical problems', meta: 'Physics · Based on last model test' },
              { title: 'Attempt Organic Conversions 25-MCQ drill', meta: 'Chemistry · Est. 20 minutes' },
              { title: 'Review definite integral sign mistakes', meta: 'Higher Math · 2 flagged questions' },
            ].map((rec) => (
              <div key={rec.title} className="px-5 py-3.5 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[#F2F7F9] font-medium">{rec.title}</div>
                  <div className="text-[#7E9F97] mt-0.5">{rec.meta}</div>
                </div>
                <Button size="sm" variant="ghost" onClick={() => onNavigate('s-exams')}>
                  Practice
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

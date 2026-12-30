import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, Plus } from 'lucide-react';
import {
  ADMISSIONS,
  ATTENDANCE_WEEKLY,
  BRANCHES,
  ENROLLMENT_REVENUE_SERIES,
  EXAM_UNIT_PERFORMANCE,
  EXAMS,
  I18N,
  RECENT_ACTIVITIES,
  formatBDT,
} from '@/src/data/mockData';
import { LangCode } from '@/src/types/erp';
import { Button, Card, PageHeader, StatCard, StatusLabel, Tabs } from '@/src/components/ui/Primitives';

const CHART_TOOLTIP_STYLE = {
  backgroundColor: '#0A1216',
  border: '1px solid rgba(33,134,136,0.5)',
  borderRadius: '6px',
  fontSize: '12px',
  color: '#F2F7F9',
};

export const AdminOverview: React.FC<{
  selectedBranch: string;
  lang: LangCode;
  onNavigate: (route: string) => void;
  onNewAdmission: () => void;
}> = ({ selectedBranch, lang, onNavigate, onNewAdmission }) => {
  const [trendMode, setTrendMode] = useState('revenue');
  const t = I18N[lang];

  const stats = useMemo(() => {
    const scope =
      selectedBranch === 'all'
        ? BRANCHES
        : BRANCHES.filter((b) => b.id === selectedBranch);
    const students = scope.reduce((s, b) => s + b.students, 0);
    const batches = scope.reduce((s, b) => s + b.activeBatches, 0);
    const teachers = scope.reduce((s, b) => s + b.teachers, 0);
    const revenue = scope.reduce((s, b) => s + b.monthlyRevenue, 0);
    const due = scope.reduce((s, b) => s + b.outstandingFees, 0);
    const avgAtt =
      scope.reduce((s, b) => s + b.attendanceRate, 0) / Math.max(1, scope.length);
    return { students, batches, teachers, revenue, due, avgAtt, branches: scope.length };
  }, [selectedBranch]);

  const branchChart = useMemo(
    () =>
      BRANCHES.map((b) => ({
        name: b.city,
        revenue: Number((b.monthlyRevenue / 100000).toFixed(2)),
        target: Number((b.monthlyTarget / 100000).toFixed(2)),
        students: b.students,
      })),
    []
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={t.dashboard}
        description={
          selectedBranch === 'all'
            ? t.overviewSubtitle
            : `${BRANCHES.find((b) => b.id === selectedBranch)?.name} · Operational summary`
        }
        actions={
          <>
            <Button variant="secondary" onClick={() => onNavigate('reports')}>
              Export Report
            </Button>
            <Button
              variant="primary"
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={onNewAdmission}
            >
              {t.quickAction}
            </Button>
          </>
        }
      />

      {/* Primary KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2.5 sm:gap-3.5">
        <StatCard
          label={t.totalStudents}
          value={stats.students.toLocaleString()}
          delta="+5.8%"
          deltaTone="positive"
          hint={`${stats.students - 112} active enrolled`}
        />
        <StatCard
          label={t.activeBatches}
          value={String(stats.batches)}
          delta={`${stats.branches} centers`}
          hint={`${stats.teachers} faculty assigned`}
        />
        <StatCard
          label={t.todayAttendance}
          value={`${stats.avgAtt.toFixed(1)}%`}
          delta="+1.2%"
          deltaTone="positive"
          hint="34 classes today"
        />
        <StatCard
          label={t.monthlyRevenue}
          value={formatBDT(stats.revenue)}
          delta="+4.9%"
          deltaTone="positive"
          hint="Dec 2026 collection"
        />
        <StatCard
          label={t.outstandingFees}
          value={formatBDT(stats.due)}
          delta="184 dues"
          deltaTone="negative"
          hint="Reminder scheduled"
        />
        <StatCard
          label={t.upcomingExams}
          value="8"
          delta="2 live"
          hint="OMR, Written & Online"
        />
      </div>

      {/* Primary Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <Card className="xl:col-span-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-[15px] font-semibold text-[#F2F7F9]">
                {trendMode === 'revenue'
                  ? 'Monthly Revenue vs Target (Lakh BDT)'
                  : 'Student Enrollment Growth'}
              </h2>
              <p className="text-xs text-[#7E9F97] mt-0.5">
                Academic session 2025–2026 · July – December
              </p>
            </div>
            <Tabs
              variant="segmented"
              activeId={trendMode}
              onChange={setTrendMode}
              items={[
                { id: 'revenue', label: 'Revenue' },
                { id: 'students', label: 'Enrollment' },
              ]}
            />
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ENROLLMENT_REVENUE_SERIES} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <defs>
                  <linearGradient id="accentArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7BD7CA" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#7BD7CA" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(33,134,136,0.18)" vertical={false} />
                <XAxis dataKey="month" stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                <Area
                  type="monotone"
                  dataKey={trendMode === 'revenue' ? 'revenue' : 'students'}
                  stroke="#7BD7CA"
                  strokeWidth={2}
                  fill="url(#accentArea)"
                  name={trendMode === 'revenue' ? 'Revenue (৳ Lakh)' : 'Students'}
                />
                {trendMode === 'revenue' && (
                  <Area
                    type="monotone"
                    dataKey="target"
                    stroke="#3BDFDE"
                    strokeWidth={1.5}
                    strokeDasharray="4 4"
                    fill="transparent"
                    name="Target (৳ Lakh)"
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="xl:col-span-4">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-[15px] font-semibold text-[#F2F7F9]">Branch Comparison</h2>
              <p className="text-xs text-[#7E9F97] mt-0.5">Revenue vs target (৳ Lakh)</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('branches')}
              className="text-xs text-[#7BD7CA] hover:underline cursor-pointer"
            >
              View all
            </button>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchChart} margin={{ top: 8, right: 4, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(33,134,136,0.18)" vertical={false} />
                <XAxis dataKey="name" stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                <Bar dataKey="target" fill="#18474B" radius={[3, 3, 0, 0]} name="Target (৳L)" />
                <Bar dataKey="revenue" fill="#7BD7CA" radius={[3, 3, 0, 0]} name="Actual (৳L)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Secondary Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <div className="mb-4">
            <h2 className="text-[15px] font-semibold text-[#F2F7F9]">Attendance by Mode (%)</h2>
            <p className="text-xs text-[#7E9F97] mt-0.5">Last 6 class days across all branches</p>
          </div>
          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ATTENDANCE_WEEKLY} margin={{ top: 6, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(33,134,136,0.16)" vertical={false} />
                <XAxis dataKey="day" stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis domain={[70, 100]} stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                <Bar dataKey="physical" fill="#7BD7CA" radius={[2, 2, 0, 0]} name="Physical %" />
                <Bar dataKey="hybrid" fill="#3BDFDE" radius={[2, 2, 0, 0]} name="Hybrid %" />
                <Bar dataKey="online" fill="#63A9E8" radius={[2, 2, 0, 0]} name="Online %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="mb-4">
            <h2 className="text-[15px] font-semibold text-[#F2F7F9]">Exam Performance by Program</h2>
            <p className="text-xs text-[#7E9F97] mt-0.5">Average score vs pass rate (%)</p>
          </div>
          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={EXAM_UNIT_PERFORMANCE} margin={{ top: 6, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(33,134,136,0.16)" vertical={false} />
                <XAxis dataKey="unit" stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis domain={[0, 100]} stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                <Bar dataKey="avg" fill="#7BD7CA" radius={[2, 2, 0, 0]} name="Avg Score %" />
                <Bar dataKey="pass" fill="#35B88A" radius={[2, 2, 0, 0]} name="Pass Rate %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Bottom Operational Lists */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <Card className="xl:col-span-5" padding="none">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#218688]/25">
            <h2 className="text-[14px] font-semibold text-[#F2F7F9]">Recent Admissions</h2>
            <button
              type="button"
              onClick={() => onNavigate('admissions')}
              className="inline-flex items-center gap-1 text-xs text-[#7BD7CA] hover:underline cursor-pointer"
            >
              Manage <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <div className="divide-y divide-[#218688]/18">
            {ADMISSIONS.slice(0, 5).map((a) => (
              <div key={a.id} className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-[#103236]/60 transition-surface">
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-[#F2F7F9] truncate">{a.applicantName}</div>
                  <div className="text-[11px] text-[#7E9F97] truncate">
                    {a.course} · {a.branchName} · GPA {a.hscGpa.toFixed(2)}
                  </div>
                </div>
                <StatusLabel
                  label={a.stage}
                  tone={
                    a.stage === 'Approved' || a.stage === 'Enrolled'
                      ? 'success'
                      : a.stage === 'Verification'
                      ? 'warning'
                      : a.stage === 'Rejected'
                      ? 'error'
                      : 'info'
                  }
                />
              </div>
            ))}
          </div>
        </Card>

        <Card className="xl:col-span-4" padding="none">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#218688]/25">
            <h2 className="text-[14px] font-semibold text-[#F2F7F9]">Examinations Schedule</h2>
            <button
              type="button"
              onClick={() => onNavigate('exams')}
              className="inline-flex items-center gap-1 text-xs text-[#7BD7CA] hover:underline cursor-pointer"
            >
              Open suite <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <div className="divide-y divide-[#218688]/18">
            {EXAMS.slice(0, 5).map((ex) => (
              <div key={ex.id} className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-[#103236]/60 transition-surface">
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-[#F2F7F9] truncate">{ex.title}</div>
                  <div className="text-[11px] text-[#7E9F97] truncate tabular-nums">
                    {ex.type} · {ex.date} · {ex.registered} reg.
                  </div>
                </div>
                <StatusLabel
                  label={ex.status}
                  tone={
                    ex.status === 'Live'
                      ? 'accent'
                      : ex.status === 'Published'
                      ? 'success'
                      : ex.status === 'Evaluating'
                      ? 'warning'
                      : 'info'
                  }
                />
              </div>
            ))}
          </div>
        </Card>

        <Card className="xl:col-span-3" padding="none">
          <div className="px-5 py-4 border-b border-[#218688]/25">
            <h2 className="text-[14px] font-semibold text-[#F2F7F9]">Recent Activity</h2>
          </div>
          <div className="divide-y divide-[#218688]/18">
            {RECENT_ACTIVITIES.map((act) => (
              <div key={act.id} className="px-5 py-3">
                <div className="text-xs font-medium text-[#F2F7F9] leading-snug">{act.title}</div>
                <div className="text-[11px] text-[#7E9F97] mt-1">
                  {act.meta} · {act.time}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import { FileText, MessageSquare, Plus } from 'lucide-react';
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BRANCHES, COURSES, STUDENTS, formatBDT } from '@/src/data/mockData';
import { StudentRecord } from '@/src/types/erp';
import { DataTable, TableColumn } from '@/src/components/shared/DataTable';
import {
  Avatar,
  Button,
  Drawer,
  PageHeader,
  Select,
  StatCard,
  StatusLabel,
  Tabs,
} from '@/src/components/ui/Primitives';

export const StudentsView: React.FC<{
  selectedBranch: string;
  onToast: (title: string, desc?: string) => void;
  onNewAdmission: () => void;
}> = ({ selectedBranch, onToast, onNewAdmission }) => {
  const [courseFilter, setCourseFilter] = useState('all');
  const [modeFilter, setModeFilter] = useState('all');
  const [activeStudent, setActiveStudent] = useState<StudentRecord | null>(null);
  const [drawerTab, setDrawerTab] = useState('overview');

  const filtered = useMemo(() => {
    return STUDENTS.filter((s) => {
      if (selectedBranch !== 'all' && s.branchId !== selectedBranch) return false;
      if (courseFilter !== 'all' && s.course !== courseFilter) return false;
      if (modeFilter !== 'all' && s.mode !== modeFilter) return false;
      return true;
    });
  }, [selectedBranch, courseFilter, modeFilter]);

  const columns: TableColumn<StudentRecord>[] = [
    {
      key: 'student',
      header: 'Student',
      sortValue: (r) => r.name,
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={r.name} src={r.avatar} size="sm" />
          <div>
            <div className="font-medium text-[#F2F7F9]">{r.name}</div>
            <div className="text-[11px] text-[#7E9F97] font-mono tabular-nums">{r.roll}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'program',
      header: 'Program & Batch',
      sortValue: (r) => r.course,
      render: (r) => (
        <div>
          <div className="text-[#F2F7F9]">{r.course}</div>
          <div className="text-[11px] text-[#7E9F97]">
            {r.batch} · {r.mode}
          </div>
        </div>
      ),
    },
    {
      key: 'branch',
      header: 'Branch',
      render: (r) => <span className="text-[#B6D0C7]">{r.branchName}</span>,
    },
    {
      key: 'phone',
      header: 'Mobile',
      defaultHidden: true,
      render: (r) => <span className="tabular-nums text-[#B6D0C7]">{r.phone}</span>,
    },
    {
      key: 'attendance',
      header: 'Attendance',
      align: 'right',
      sortValue: (r) => r.attendanceRate,
      render: (r) => <span className="tabular-nums">{r.attendanceRate.toFixed(1)}%</span>,
    },
    {
      key: 'score',
      header: 'Avg Score',
      align: 'right',
      sortValue: (r) => r.avgExamScore,
      render: (r) => (
        <span className="tabular-nums text-[#7BD7CA] font-medium">
          {r.avgExamScore.toFixed(1)}%
        </span>
      ),
    },
    {
      key: 'due',
      header: 'Due Fee',
      align: 'right',
      sortValue: (r) => r.dueFee,
      render: (r) => (
        <span className={`tabular-nums ${r.dueFee > 0 ? 'text-[#E7AD52]' : 'text-[#7E9F97]'}`}>
          {r.dueFee > 0 ? formatBDT(r.dueFee) : 'Settled'}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => (
        <StatusLabel
          label={r.status}
          tone={
            r.status === 'Active'
              ? 'success'
              : r.status === 'Due Overdue'
              ? 'error'
              : r.status === 'On Hold'
              ? 'warning'
              : 'info'
          }
        />
      ),
    },
  ];

  const examHistory = useMemo(
    () => [
      { exam: 'MT-03', score: 74 },
      { exam: 'MT-04', score: 79 },
      { exam: 'MT-05', score: 77 },
      { exam: 'MT-06', score: 83 },
      { exam: 'MT-07', score: 81 },
      { exam: 'MT-08', score: activeStudent?.avgExamScore || 85 },
    ],
    [activeStudent]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Student Management"
        description="Searchable student directory with academic profile, guardian links, payments, and exam history."
        actions={
          <Button
            variant="primary"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={onNewAdmission}
          >
            Enroll Student
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Showing Students" value={String(filtered.length)} hint="Sample active cohort" />
        <StatCard
          label="Avg Attendance"
          value={`${(
            filtered.reduce((s, x) => s + x.attendanceRate, 0) / Math.max(1, filtered.length)
          ).toFixed(1)}%`}
          deltaTone="positive"
        />
        <StatCard
          label="Avg Model Score"
          value={`${(
            filtered.reduce((s, x) => s + x.avgExamScore, 0) / Math.max(1, filtered.length)
          ).toFixed(1)}%`}
        />
        <StatCard
          label="Pending Dues"
          value={formatBDT(filtered.reduce((s, x) => s + x.dueFee, 0))}
          deltaTone="negative"
        />
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        searchPlaceholder="Search name, roll, college, guardian..."
        searchFilter={(r, q) =>
          r.name.toLowerCase().includes(q) ||
          r.roll.toLowerCase().includes(q) ||
          r.college.toLowerCase().includes(q) ||
          r.phone.toLowerCase().includes(q)
        }
        selectable
        onRowClick={(row) => {
          setActiveStudent(row);
          setDrawerTab('overview');
        }}
        onExport={(rows) => onToast('Student roster exported', `${rows.length} students saved as CSV.`)}
        bulkActions={(ids, clear) => (
          <>
            <Button
              size="sm"
              variant="secondary"
              leftIcon={<MessageSquare className="h-3.5 w-3.5" />}
              onClick={() => {
                clear();
                onToast('SMS queued', `Notice queued for ${ids.length} students & guardians.`);
              }}
            >
              Send SMS
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                clear();
                onToast('Batch assignment updated', `${ids.length} students reassigned.`);
              }}
            >
              Assign Batch
            </Button>
          </>
        )}
        toolbarExtra={
          <>
            <Select
              aria-label="Filter by course"
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Courses' },
                ...COURSES.map((c) => ({ value: c.name, label: c.name })),
              ]}
            />
            <Select
              aria-label="Filter by mode"
              value={modeFilter}
              onChange={(e) => setModeFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Modes' },
                { value: 'Physical', label: 'Physical' },
                { value: 'Online', label: 'Online' },
                { value: 'Hybrid', label: 'Hybrid' },
              ]}
            />
          </>
        }
      />

      {/* Rich Student Profile Drawer */}
      <Drawer
        open={Boolean(activeStudent)}
        onClose={() => setActiveStudent(null)}
        title={activeStudent ? `${activeStudent.name} (${activeStudent.nameBn})` : ''}
        subtitle={activeStudent ? `${activeStudent.roll} · ${activeStudent.branchName}` : ''}
        width="xl"
        footer={
          <>
            <Button
              variant="secondary"
              leftIcon={<MessageSquare className="h-3.5 w-3.5" />}
              onClick={() => onToast('Guardian SMS sent', `Sent to ${activeStudent?.guardianPhone}`)}
            >
              Message Guardian
            </Button>
            <Button variant="primary" onClick={() => setActiveStudent(null)}>
              Done
            </Button>
          </>
        }
      >
        {activeStudent && (
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar name={activeStudent.name} src={activeStudent.avatar} size="xl" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-base font-semibold text-[#F2F7F9]">
                    {activeStudent.name}
                  </span>
                  <StatusLabel
                    label={activeStudent.status}
                    tone={activeStudent.status === 'Active' ? 'success' : 'error'}
                  />
                </div>
                <div className="text-xs text-[#B6D0C7] mt-1">
                  {activeStudent.course} · {activeStudent.batch} · {activeStudent.mode}
                </div>
                <div className="text-xs text-[#7E9F97] mt-0.5 tabular-nums">
                  Enrolled {activeStudent.enrolledDate} · Rank #{activeStudent.meritRank}
                </div>
              </div>
            </div>

            <Tabs
              activeId={drawerTab}
              onChange={setDrawerTab}
              items={[
                { id: 'overview', label: 'Overview' },
                { id: 'academics', label: 'Exams & Attendance' },
                { id: 'payments', label: 'Payments' },
                { id: 'documents', label: 'Documents' },
              ]}
            />

            {drawerTab === 'overview' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  {[
                    { k: 'College', v: activeStudent.college },
                    { k: 'HSC Group', v: activeStudent.hscGroup },
                    { k: 'SSC GPA', v: activeStudent.sscGpa.toFixed(2) },
                    { k: 'HSC GPA', v: activeStudent.hscGpa.toFixed(2) },
                    { k: 'Student Mobile', v: activeStudent.phone },
                    { k: 'Guardian Name', v: activeStudent.guardianName },
                    { k: 'Guardian Mobile', v: activeStudent.guardianPhone },
                    { k: 'Branch', v: BRANCHES.find((b) => b.id === activeStudent.branchId)?.area || activeStudent.branchName },
                  ].map((item) => (
                    <div key={item.k} className="p-3 rounded-md bg-[#0A1216] border border-[#218688]/22">
                      <div className="text-[#7E9F97]">{item.k}</div>
                      <div className="text-[#F2F7F9] font-medium mt-0.5 tabular-nums">{item.v}</div>
                    </div>
                  ))}
                </div>
                <Select
                  label="Reassign Batch"
                  defaultValue={activeStudent.batch}
                  options={[
                    { value: activeStudent.batch, label: activeStudent.batch },
                    { value: 'BUET Prime A1', label: 'BUET Prime A1' },
                    { value: 'DMC Focused M2', label: 'DMC Focused M2' },
                    { value: 'DU Alpha K1', label: 'DU Alpha K1' },
                    { value: 'Combined C3', label: 'Combined C3 (Online)' },
                  ]}
                />
              </div>
            )}

            {drawerTab === 'academics' && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-md bg-[#0A1216] border border-[#218688]/22">
                    <div className="text-[#7E9F97]">Attendance</div>
                    <div className="text-lg font-semibold text-[#F2F7F9] tabular-nums mt-1">
                      {activeStudent.attendanceRate}%
                    </div>
                  </div>
                  <div className="p-3 rounded-md bg-[#0A1216] border border-[#218688]/22">
                    <div className="text-[#7E9F97]">Avg Score</div>
                    <div className="text-lg font-semibold text-[#7BD7CA] tabular-nums mt-1">
                      {activeStudent.avgExamScore}%
                    </div>
                  </div>
                  <div className="p-3 rounded-md bg-[#0A1216] border border-[#218688]/22">
                    <div className="text-[#7E9F97]">Merit Rank</div>
                    <div className="text-lg font-semibold text-[#3BDFDE] tabular-nums mt-1">
                      #{activeStudent.meritRank}
                    </div>
                  </div>
                </div>
                <div className="h-[190px] w-full p-3 rounded-md bg-[#0A1216] border border-[#218688]/22">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={examHistory}>
                      <XAxis dataKey="exam" stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                      <YAxis domain={[60, 100]} stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0A1216',
                          border: '1px solid #218688',
                          fontSize: '12px',
                        }}
                      />
                      <Line type="monotone" dataKey="score" stroke="#7BD7CA" strokeWidth={2} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {drawerTab === 'payments' && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-md bg-[#0A1216] border border-[#218688]/22">
                    <div className="text-[#7E9F97]">Total Fee</div>
                    <div className="text-base font-semibold text-[#F2F7F9] tabular-nums mt-1">
                      {formatBDT(activeStudent.totalFee)}
                    </div>
                  </div>
                  <div className="p-3 rounded-md bg-[#0A1216] border border-[#218688]/22">
                    <div className="text-[#7E9F97]">Paid</div>
                    <div className="text-base font-semibold text-[#35B88A] tabular-nums mt-1">
                      {formatBDT(activeStudent.paidFee)}
                    </div>
                  </div>
                  <div className="p-3 rounded-md bg-[#0A1216] border border-[#218688]/22">
                    <div className="text-[#7E9F97]">Balance Due</div>
                    <div className="text-base font-semibold text-[#E7AD52] tabular-nums mt-1">
                      {formatBDT(activeStudent.dueFee)}
                    </div>
                  </div>
                </div>
                <div className="border border-[#218688]/25 rounded-md divide-y divide-[#218688]/18 text-xs">
                  <div className="flex justify-between px-4 py-3 bg-[#0A1216]/60">
                    <span>Installment 1 · bKash · MR-26-7901</span>
                    <span className="font-mono tabular-nums text-[#35B88A]">
                      {formatBDT(Math.min(activeStudent.paidFee, 10000))}
                    </span>
                  </div>
                  {activeStudent.paidFee > 10000 && (
                    <div className="flex justify-between px-4 py-3 bg-[#0A1216]/60">
                      <span>Installment 2 · Bank Transfer · MR-26-8842</span>
                      <span className="font-mono tabular-nums text-[#35B88A]">
                        {formatBDT(activeStudent.paidFee - 10000)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {drawerTab === 'documents' && (
              <div className="space-y-2.5">
                {['HSC Academic Transcript.pdf', 'SSC Marksheet.pdf', 'Passport Size Photo.jpg', 'Guardian NID Copy.pdf'].map(
                  (doc) => (
                    <div
                      key={doc}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-md bg-[#0A1216] border border-[#218688]/25 text-xs"
                    >
                      <span className="flex items-center gap-2 text-[#F2F7F9]">
                        <FileText className="h-4 w-4 text-[#7BD7CA]" />
                        {doc}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToast('Document opened', doc)}
                        className="text-[#7BD7CA] hover:underline cursor-pointer"
                      >
                        View
                      </button>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
};

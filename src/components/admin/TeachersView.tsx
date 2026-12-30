import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { TEACHERS, formatBDT } from '@/src/data/mockData';
import {
  Avatar,
  Button,
  Card,
  PageHeader,
  StatCard,
  StatusLabel,
  Tabs,
} from '@/src/components/ui/Primitives';

const LEAVE_REQUESTS = [
  { id: 'lv-1', teacher: 'Naimul Islam', branch: 'Chattogram Branch', dates: 'Dec 26 – Dec 28, 2026', reason: 'Family medical emergency', status: 'Pending' },
  { id: 'lv-2', teacher: 'Shahriar Kabir', branch: 'Khulna Branch', dates: 'Jan 03, 2027', reason: 'University convocation', status: 'Pending' },
  { id: 'lv-3', teacher: 'Mousumi Akter', branch: 'Rajshahi Branch', dates: 'Dec 12, 2026', reason: 'Casual leave', status: 'Approved' },
];

export const TeachersView: React.FC<{ onToast: (title: string, desc?: string) => void }> = ({
  onToast,
}) => {
  const [tab, setTab] = useState('directory');
  const [leaves, setLeaves] = useState(LEAVE_REQUESTS);

  const totalPayroll = TEACHERS.reduce((s, t) => s + t.monthlySalary, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Teachers & Employees"
        description="Faculty directory, workload assignments, attendance, leave approvals, and monthly payroll sheet."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Total Faculty (Core)" value={String(TEACHERS.length)} hint="83 across all branches" />
        <StatCard label="Weekly Teaching Hrs" value={String(TEACHERS.reduce((s, t) => s + t.weeklyHours, 0))} />
        <StatCard label="Monthly Payroll" value={formatBDT(totalPayroll)} hint="Disbursement Dec 31" />
        <StatCard
          label="Pending Leaves"
          value={String(leaves.filter((l) => l.status === 'Pending').length)}
        />
      </div>

      <Tabs
        activeId={tab}
        onChange={setTab}
        items={[
          { id: 'directory', label: 'Faculty Directory', count: TEACHERS.length },
          { id: 'leaves', label: 'Leave Requests', count: leaves.length },
          { id: 'payroll', label: 'Salary & Payroll' },
        ]}
      />

      {tab === 'directory' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {TEACHERS.map((t) => (
            <Card key={t.id} className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar name={t.name} src={t.avatar} size="lg" />
                  <div>
                    <h3 className="text-[14px] font-semibold text-[#F2F7F9]">{t.name}</h3>
                    <div className="text-xs text-[#7BD7CA]">{t.subject}</div>
                    <div className="text-[11px] text-[#7E9F97]">{t.education}</div>
                  </div>
                </div>
                <StatusLabel
                  label={t.status}
                  tone={t.status === 'Active' ? 'success' : 'warning'}
                />
              </div>
              <div className="pt-3 border-t border-[#218688]/20 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <div className="text-[#7E9F97]">Batches</div>
                  <div className="text-[#F2F7F9] tabular-nums">{t.batches} assigned ({t.weeklyHours}h/wk)</div>
                </div>
                <div>
                  <div className="text-[#7E9F97]">Attendance</div>
                  <div className="text-[#F2F7F9] tabular-nums">{t.attendanceRate}%</div>
                </div>
                <div className="col-span-2">
                  <div className="text-[#7E9F97]">Branches</div>
                  <div className="text-[#B6D0C7]">{t.branches.join(' · ')}</div>
                </div>
                <div className="col-span-2 tabular-nums text-[#7E9F97]">
                  {t.phone} · {t.email}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'leaves' && (
        <Card padding="none" className="divide-y divide-[#218688]/20">
          {leaves.map((l) => (
            <div key={l.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4">
              <div>
                <div className="text-[13px] font-semibold text-[#F2F7F9]">{l.teacher}</div>
                <div className="text-xs text-[#B6D0C7] mt-0.5">
                  {l.branch} · {l.dates}
                </div>
                <div className="text-xs text-[#7E9F97] mt-0.5">{l.reason}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {l.status === 'Pending' ? (
                  <>
                    <Button
                      size="sm"
                      variant="outline"
                      leftIcon={<Check className="h-3.5 w-3.5" />}
                      onClick={() => {
                        setLeaves((prev) =>
                          prev.map((x) => (x.id === l.id ? { ...x, status: 'Approved' } : x))
                        );
                        onToast('Leave approved', `${l.teacher} leave request approved.`);
                      }}
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setLeaves((prev) =>
                          prev.map((x) => (x.id === l.id ? { ...x, status: 'Declined' } : x))
                        );
                        onToast('Leave declined', `${l.teacher} request declined.`);
                      }}
                    >
                      <X className="h-3.5 w-3.5 text-[#E36D73]" />
                    </Button>
                  </>
                ) : (
                  <StatusLabel
                    label={l.status}
                    tone={l.status === 'Approved' ? 'success' : 'error'}
                  />
                )}
              </div>
            </div>
          ))}
        </Card>
      )}

      {tab === 'payroll' && (
        <Card padding="none" className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="bg-[#0A1216] border-b border-[#218688]/25 text-[11px] text-[#B6D0C7]">
              <tr>
                <th className="px-5 py-2.5">ID</th>
                <th className="px-5 py-2.5">Faculty Name</th>
                <th className="px-5 py-2.5">Designation</th>
                <th className="px-5 py-2.5 text-right">Weekly Hrs</th>
                <th className="px-5 py-2.5 text-right">Net Payable</th>
                <th className="px-5 py-2.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#218688]/18">
              {TEACHERS.map((t) => (
                <tr key={t.id}>
                  <td className="px-5 py-3 font-mono text-xs text-[#7E9F97] tabular-nums">{t.empId}</td>
                  <td className="px-5 py-3 font-medium text-[#F2F7F9]">{t.name}</td>
                  <td className="px-5 py-3 text-xs text-[#B6D0C7]">{t.designation}</td>
                  <td className="px-5 py-3 text-right tabular-nums text-xs">{t.weeklyHours}h</td>
                  <td className="px-5 py-3 text-right font-mono tabular-nums text-[#7BD7CA]">
                    {formatBDT(t.monthlySalary)}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <StatusLabel label="Scheduled" tone="info" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
};

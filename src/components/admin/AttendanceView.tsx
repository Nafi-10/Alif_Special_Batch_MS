import React, { useState } from 'react';
import { QrCode, Save } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ATTENDANCE_WEEKLY, STUDENTS, TEACHERS } from '@/src/data/mockData';
import {
  Button,
  Card,
  PageHeader,
  Select,
  StatCard,
  Tabs,
} from '@/src/components/ui/Primitives';

type MarkState = 'P' | 'A' | 'L';

export const AttendanceView: React.FC<{ onToast: (title: string, desc?: string) => void }> = ({
  onToast,
}) => {
  const [tab, setTab] = useState('manual');
  const [batch, setBatch] = useState('BUET Prime A1');
  const [marks, setMarks] = useState<Record<string, MarkState>>(() =>
    Object.fromEntries(STUDENTS.map((s, i) => [s.id, i === 2 ? 'A' : i === 7 ? 'L' : 'P']))
  );
  const [qrScanned, setQrScanned] = useState<string[]>([
    'ENG-26-1042 · Mir Shakib (08:21 AM)',
    'MED-26-2018 · Nusrat Jahan (08:24 AM)',
  ]);

  const counts = Object.values(marks).reduce(
    (acc, v) => {
      acc[v] += 1;
      return acc;
    },
    { P: 0, A: 0, L: 0 }
  );

  const simulateQrScan = () => {
    const next = STUDENTS[qrScanned.length % STUDENTS.length];
    const line = `${next.roll} · ${next.name} (${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })})`;
    setQrScanned((prev) => [line, ...prev.slice(0, 5)]);
    setMarks((prev) => ({ ...prev, [next.id]: 'P' }));
    onToast('QR check-in recorded', `${next.name} marked present.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance Management"
        description="Track student and teacher attendance via QR check-in, manual roll call, and cross-mode analytics."
        actions={
          <Button
            variant="primary"
            leftIcon={<Save className="h-4 w-4" />}
            onClick={() =>
              onToast('Attendance saved', `${batch}: ${counts.P} present, ${counts.A} absent, ${counts.L} late.`)
            }
          >
            Save Attendance
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Present Today" value={String(counts.P)} deltaTone="positive" delta="91.4% avg" />
        <StatCard label="Absent Today" value={String(counts.A)} deltaTone="negative" hint="SMS alerts ready" />
        <StatCard label="Late Arrivals" value={String(counts.L)} />
        <StatCard label="Faculty Present" value="4 / 5" hint="1 approved leave" />
      </div>

      <Tabs
        activeId={tab}
        onChange={setTab}
        items={[
          { id: 'manual', label: 'Manual Attendance' },
          { id: 'qr', label: 'QR Attendance' },
          { id: 'teachers', label: 'Teacher Attendance' },
          { id: 'reports', label: 'Weekly Trend' },
        ]}
      />

      {tab === 'manual' && (
        <Card padding="none">
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#218688]/25">
            <Select
              value={batch}
              onChange={(e) => setBatch(e.target.value)}
              options={[
                { value: 'BUET Prime A1', label: 'BUET Prime A1 · Dhaka' },
                { value: 'DMC Focused M2', label: 'DMC Focused M2 · Dhaka' },
                { value: 'DU Alpha K1', label: 'DU Alpha K1 · Khulna' },
              ]}
            />
            <div className="flex items-center gap-2 text-xs">
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  setMarks(Object.fromEntries(STUDENTS.map((s) => [s.id, 'P'])))
                }
              >
                Mark All Present
              </Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead className="bg-[#0A1216]/90 border-b border-[#218688]/25 text-[11px] text-[#B6D0C7]">
                <tr>
                  <th className="px-5 py-2.5">Roll</th>
                  <th className="px-5 py-2.5">Student</th>
                  <th className="px-5 py-2.5">Branch</th>
                  <th className="px-5 py-2.5 text-right">Term Rate</th>
                  <th className="px-5 py-2.5 text-right">Mark Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#218688]/18">
                {STUDENTS.map((s) => {
                  const st = marks[s.id] || 'P';
                  return (
                    <tr key={s.id} className="hover:bg-[#103236]/60">
                      <td className="px-5 py-2.5 font-mono text-xs tabular-nums text-[#B6D0C7]">
                        {s.roll}
                      </td>
                      <td className="px-5 py-2.5 font-medium text-[#F2F7F9]">{s.name}</td>
                      <td className="px-5 py-2.5 text-xs text-[#7E9F97]">{s.branchName}</td>
                      <td className="px-5 py-2.5 text-right tabular-nums text-xs text-[#B6D0C7]">
                        {s.attendanceRate}%
                      </td>
                      <td className="px-5 py-2.5 text-right">
                        <div className="inline-flex items-center gap-1 p-0.5 rounded bg-[#0A1216] border border-[#218688]/25">
                          {(
                            [
                              { k: 'P', label: 'Present', cls: 'bg-[#35B88A]/20 text-[#35B88A] border-[#35B88A]/50' },
                              { k: 'L', label: 'Late', cls: 'bg-[#E7AD52]/20 text-[#E7AD52] border-[#E7AD52]/50' },
                              { k: 'A', label: 'Absent', cls: 'bg-[#E36D73]/20 text-[#E36D73] border-[#E36D73]/50' },
                            ] as { k: MarkState; label: string; cls: string }[]
                          ).map((opt) => (
                            <button
                              key={opt.k}
                              type="button"
                              onClick={() => setMarks((prev) => ({ ...prev, [s.id]: opt.k }))}
                              className={`h-7 px-2.5 rounded text-xs font-medium border cursor-pointer transition-surface ${
                                st === opt.k
                                  ? opt.cls
                                  : 'border-transparent text-[#7E9F97] hover:text-[#F2F7F9]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'qr' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="flex flex-col items-center text-center py-8">
            <div className="h-44 w-44 rounded-lg bg-[#F2F7F9] p-4 flex items-center justify-center border border-[#218688]">
              <QrCode className="h-32 w-32 text-[#0A1216]" strokeWidth={1.5} />
            </div>
            <h3 className="text-[15px] font-semibold text-[#F2F7F9] mt-4">
              {batch} · Room 402
            </h3>
            <p className="text-xs text-[#7E9F97] mt-1 max-w-xs">
              Students scan the classroom QR token using the mobile portal to verify check-in automatically.
            </p>
            <Button variant="primary" className="mt-5" onClick={simulateQrScan}>
              Simulate Student Scan
            </Button>
          </Card>

          <Card padding="none">
            <div className="px-5 py-3.5 border-b border-[#218688]/25 text-sm font-semibold text-[#F2F7F9]">
              Recent QR Check-ins
            </div>
            <div className="divide-y divide-[#218688]/18">
              {qrScanned.map((line, i) => (
                <div key={i} className="px-5 py-3 text-xs font-mono tabular-nums text-[#B6D0C7] flex justify-between">
                  <span>{line}</span>
                  <span className="text-[#35B88A]">Verified</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'teachers' && (
        <Card padding="none" className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="bg-[#0A1216] border-b border-[#218688]/25 text-[11px] text-[#B6D0C7]">
              <tr>
                <th className="px-5 py-2.5">Faculty</th>
                <th className="px-5 py-2.5">Subject</th>
                <th className="px-5 py-2.5">Branches</th>
                <th className="px-5 py-2.5 text-right">Monthly Rate</th>
                <th className="px-5 py-2.5 text-right">Today</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#218688]/18">
              {TEACHERS.map((t) => (
                <tr key={t.id}>
                  <td className="px-5 py-3 font-medium text-[#F2F7F9]">{t.name}</td>
                  <td className="px-5 py-3 text-xs text-[#B6D0C7]">{t.subject}</td>
                  <td className="px-5 py-3 text-xs text-[#7E9F97]">{t.branches.join(', ')}</td>
                  <td className="px-5 py-3 text-right tabular-nums text-xs">{t.attendanceRate}%</td>
                  <td className="px-5 py-3 text-right text-xs">
                    <span className={t.status === 'Active' ? 'text-[#35B88A]' : 'text-[#E7AD52]'}>
                      {t.status === 'Active' ? 'Checked In' : 'On Leave'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === 'reports' && (
        <Card>
          <h3 className="text-sm font-semibold text-[#F2F7F9] mb-4">
            Attendance Rate by Delivery Mode (%)
          </h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ATTENDANCE_WEEKLY}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(33,134,136,0.18)" vertical={false} />
                <XAxis dataKey="day" stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis domain={[70, 100]} stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0A1216', border: '1px solid #218688', fontSize: '12px' }} />
                <Bar dataKey="physical" fill="#7BD7CA" radius={[3, 3, 0, 0]} name="Physical %" />
                <Bar dataKey="hybrid" fill="#3BDFDE" radius={[3, 3, 0, 0]} name="Hybrid %" />
                <Bar dataKey="online" fill="#63A9E8" radius={[3, 3, 0, 0]} name="Online %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}
    </div>
  );
};

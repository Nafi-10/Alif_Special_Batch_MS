import React, { useState } from 'react';
import { Download, FileSpreadsheet, FileText } from 'lucide-react';
import { BRANCHES, formatBDT } from '@/src/data/mockData';
import { Button, Card, PageHeader, Select } from '@/src/components/ui/Primitives';

const REPORT_CATALOG = [
  { id: 'student', name: 'Student Enrollment Report', desc: 'Active/hold/completed breakdown by batch & mode.' },
  { id: 'admission', name: 'Admission Conversion Report', desc: 'Enquiry-to-enrollment funnel across sources.' },
  { id: 'branch', name: 'Branch Performance Report', desc: 'Seat utilization, attendance, and revenue vs target.' },
  { id: 'attendance', name: 'Attendance Summary Report', desc: 'Physical, online, and hybrid daily rates.' },
  { id: 'exam', name: 'Examination Analytics Report', desc: 'Unit score distributions, pass rates, negative marks.' },
  { id: 'finance', name: 'Financial Collection & Dues', desc: 'BDT receipts, installment aging, cashbook ledger.' },
  { id: 'teacher', name: 'Faculty Workload & Payroll', desc: 'Weekly hours, attendance, and honorarium summary.' },
  { id: 'success', name: 'Admission Success Report', desc: 'Historical DU, BUET, Medical & GST placement stats.' },
];

export const ReportsView: React.FC<{ onToast: (title: string, desc?: string) => void }> = ({
  onToast,
}) => {
  const [selectedId, setSelectedId] = useState('branch');
  const [branch, setBranch] = useState('all');

  const active = REPORT_CATALOG.find((r) => r.id === selectedId) || REPORT_CATALOG[0];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & Exports"
        description="Generate structured academic, operational, and financial reports ready for PDF or Excel export."
        actions={
          <>
            <Button
              variant="secondary"
              leftIcon={<FileSpreadsheet className="h-4 w-4" />}
              onClick={() => onToast('Excel export ready', `${active.name}.xlsx downloaded.`)}
            >
              Export Excel
            </Button>
            <Button
              variant="primary"
              leftIcon={<FileText className="h-4 w-4" />}
              onClick={() => onToast('PDF export ready', `${active.name}.pdf generated.`)}
            >
              Export PDF
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-4 space-y-2">
          {REPORT_CATALOG.map((r) => {
            const isSel = r.id === selectedId;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedId(r.id)}
                className={`w-full text-left p-3.5 rounded-lg border transition-surface cursor-pointer ${
                  isSel
                    ? 'bg-[#0C272A] border-[#7BD7CA]/70'
                    : 'bg-[#0C272A]/60 border-[#218688]/25 hover:border-[#218688]/60'
                }`}
              >
                <div className={`text-[13px] font-medium ${isSel ? 'text-[#7BD7CA]' : 'text-[#F2F7F9]'}`}>
                  {r.name}
                </div>
                <div className="text-[11px] text-[#7E9F97] mt-0.5">{r.desc}</div>
              </button>
            );
          })}
        </div>

        <Card className="xl:col-span-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#218688]/25">
            <div>
              <h2 className="text-base font-semibold text-[#F2F7F9]">{active.name}</h2>
              <p className="text-xs text-[#7E9F97] mt-0.5">Session 2025–2026 · Live preview</p>
            </div>
            <Select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              options={[
                { value: 'all', label: 'All Branches' },
                ...BRANCHES.map((b) => ({ value: b.id, label: b.name })),
              ]}
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead className="bg-[#0A1216] border-b border-[#218688]/25 text-[11px] text-[#B6D0C7]">
                <tr>
                  <th className="px-4 py-2.5">Branch</th>
                  <th className="px-4 py-2.5 text-right">Students</th>
                  <th className="px-4 py-2.5 text-right">Batches</th>
                  <th className="px-4 py-2.5 text-right">Attendance</th>
                  <th className="px-4 py-2.5 text-right">Revenue (BDT)</th>
                  <th className="px-4 py-2.5 text-right">Due (BDT)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#218688]/18">
                {BRANCHES.filter((b) => branch === 'all' || b.id === branch).map((b) => (
                  <tr key={b.id}>
                    <td className="px-4 py-3 font-medium text-[#F2F7F9]">{b.name}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{b.students}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{b.activeBatches}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{b.attendanceRate}%</td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[#7BD7CA]">
                      {formatBDT(b.monthlyRevenue)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-[#E7AD52]">
                      {formatBDT(b.outstandingFees)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-end pt-2">
            <Button
              size="sm"
              variant="outline"
              leftIcon={<Download className="h-3.5 w-3.5" />}
              onClick={() => onToast('Report snapshot saved', `${active.name} archived.`)}
            >
              Download Snapshot
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

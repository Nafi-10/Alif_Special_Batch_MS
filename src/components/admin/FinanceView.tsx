import React, { useState } from 'react';
import { Plus, Printer } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BRANCHES, COURSES, INVOICES, formatBDT } from '@/src/data/mockData';
import { InvoiceRecord } from '@/src/types/erp';
import { DataTable, TableColumn } from '@/src/components/shared/DataTable';
import {
  Button,
  Card,
  Input,
  Modal,
  PageHeader,
  Select,
  StatCard,
  StatusLabel,
  Tabs,
} from '@/src/components/ui/Primitives';

const EXPENSES = [
  { id: 'exp-1', title: 'Faculty Monthly Honorarium', branch: 'All Branches', category: 'Payroll', amount: 840000, date: '2026-12-05' },
  { id: 'exp-2', title: 'Campus Rent — Green Road & Sonadanga', branch: 'Dhaka / Khulna', category: 'Rent', amount: 365000, date: '2026-12-02' },
  { id: 'exp-3', title: 'OMR Sheet & Question Printing', branch: 'Dhaka Branch', category: 'Printing', amount: 94500, date: '2026-12-14' },
  { id: 'exp-4', title: 'SMS Gateway & Cloud Livestream Bandwidth', branch: 'Online Wing', category: 'Tech & Ops', amount: 48200, date: '2026-12-18' },
];

export const FinanceView: React.FC<{
  onOpenReceipt: (invoice: InvoiceRecord) => void;
  onToast: (title: string, desc?: string) => void;
}> = ({ onOpenReceipt, onToast }) => {
  const [tab, setTab] = useState('invoices');
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INVOICES);
  const [collectOpen, setCollectOpen] = useState(false);
  const [studentName, setStudentName] = useState('Mir Shakib');
  const [amount, setAmount] = useState('5000');
  const [method, setMethod] = useState<InvoiceRecord['method']>('bKash');

  const handleCollect = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amount) || 5000;
    const rec: InvoiceRecord = {
      id: `inv-${Date.now()}`,
      receiptNo: `MR-26-${8850 + invoices.length}`,
      studentName,
      roll: 'ENG-26-1042',
      branch: 'Dhaka Branch',
      course: 'Engineering Admission',
      installment: 'Installment Payment',
      amount: amt,
      paidAmount: amt,
      method,
      date: '2026-12-26',
      dueDate: '2026-12-26',
      status: 'Paid',
    };
    setInvoices((prev) => [rec, ...prev]);
    setCollectOpen(false);
    onToast('Payment recorded', `${formatBDT(amt)} collected via ${method} (${rec.receiptNo}).`);
    onOpenReceipt(rec);
  };

  const columns: TableColumn<InvoiceRecord>[] = [
    {
      key: 'receipt',
      header: 'Receipt No.',
      render: (r) => <span className="font-mono text-xs text-[#7BD7CA] tabular-nums">{r.receiptNo}</span>,
    },
    {
      key: 'student',
      header: 'Student',
      sortValue: (r) => r.studentName,
      render: (r) => (
        <div>
          <div className="font-medium text-[#F2F7F9]">{r.studentName}</div>
          <div className="text-[11px] text-[#7E9F97] font-mono tabular-nums">{r.roll}</div>
        </div>
      ),
    },
    {
      key: 'course',
      header: 'Course & Installment',
      render: (r) => (
        <div>
          <div>{r.course}</div>
          <div className="text-[11px] text-[#7E9F97]">{r.installment}</div>
        </div>
      ),
    },
    {
      key: 'method',
      header: 'Method',
      render: (r) => <span className="text-xs text-[#B6D0C7]">{r.method}</span>,
    },
    {
      key: 'amount',
      header: 'Paid / Total',
      align: 'right',
      sortValue: (r) => r.amount,
      render: (r) => (
        <span className="font-mono text-xs tabular-nums">
          <span className="text-[#F2F7F9]">{formatBDT(r.paidAmount)}</span>
          <span className="text-[#7E9F97]"> / {formatBDT(r.amount)}</span>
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
            r.status === 'Paid'
              ? 'success'
              : r.status === 'Overdue'
              ? 'error'
              : r.status === 'Partial'
              ? 'warning'
              : 'neutral'
          }
        />
      ),
    },
    {
      key: 'receiptAction',
      header: 'Receipt',
      align: 'right',
      render: (r) => (
        <Button
          size="sm"
          variant="ghost"
          leftIcon={<Printer className="h-3.5 w-3.5" />}
          onClick={(e) => {
            e.stopPropagation();
            onOpenReceipt(r);
          }}
        >
          Print
        </Button>
      ),
    },
  ];

  const branchChart = BRANCHES.map((b) => ({
    name: b.city,
    collected: Math.round(b.monthlyRevenue / 1000),
    due: Math.round(b.outstandingFees / 1000),
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Finance & Fee Management"
        description="Collections, fee structures, installments, scholarships, cashbook expenses, and printable BDT money receipts."
        actions={
          <Button
            variant="primary"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => setCollectOpen(true)}
          >
            Collect Payment
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Monthly Collection" value={formatBDT(2845000)} delta="+4.9%" deltaTone="positive" />
        <StatCard label="Outstanding Dues" value={formatBDT(612500)} delta="184 students" deltaTone="negative" />
        <StatCard label="Monthly Expenses" value={formatBDT(1347700)} hint="Payroll, rent & ops" />
        <StatCard label="Net Cashflow" value={formatBDT(1497300)} delta="52.6% margin" deltaTone="positive" />
      </div>

      <Tabs
        activeId={tab}
        onChange={setTab}
        items={[
          { id: 'invoices', label: 'Invoices & Receipts', count: invoices.length },
          { id: 'structures', label: 'Fee Structures' },
          { id: 'expenses', label: 'Expenses & Cashbook' },
          { id: 'branches', label: 'Branch Overview' },
        ]}
      />

      {tab === 'invoices' && (
        <DataTable
          data={invoices}
          columns={columns}
          searchPlaceholder="Search receipt, student, roll..."
          searchFilter={(r, q) =>
            r.receiptNo.toLowerCase().includes(q) ||
            r.studentName.toLowerCase().includes(q) ||
            r.roll.toLowerCase().includes(q)
          }
          onExport={(rows) => onToast('Ledger exported', `${rows.length} invoices exported to Excel.`)}
        />
      )}

      {tab === 'structures' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {COURSES.map((c) => (
            <Card key={c.id} className="space-y-3">
              <div>
                <h3 className="text-[15px] font-semibold text-[#F2F7F9]">{c.name}</h3>
                <p className="text-xs text-[#7E9F97]">{c.duration} · {c.mode}</p>
              </div>
              <div className="text-2xl font-semibold text-[#7BD7CA] tabular-nums">
                {formatBDT(c.totalFee)}
              </div>
              <div className="pt-3 border-t border-[#218688]/20 text-xs space-y-1.5 text-[#B6D0C7]">
                <div className="flex justify-between">
                  <span>Admission installment</span>
                  <span className="font-mono tabular-nums">{formatBDT(Math.round(c.totalFee * 0.5))}</span>
                </div>
                <div className="flex justify-between">
                  <span>2nd installment (60 days)</span>
                  <span className="font-mono tabular-nums">{formatBDT(Math.round(c.totalFee * 0.5))}</span>
                </div>
                <div className="flex justify-between text-[#35B88A]">
                  <span>Golden GPA-5 Scholarship</span>
                  <span className="font-mono tabular-nums">−{formatBDT(2500)}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'expenses' && (
        <Card padding="none" className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="bg-[#0A1216] border-b border-[#218688]/25 text-[11px] text-[#B6D0C7]">
              <tr>
                <th className="px-5 py-2.5">Expense Item</th>
                <th className="px-5 py-2.5">Category</th>
                <th className="px-5 py-2.5">Branch</th>
                <th className="px-5 py-2.5">Date</th>
                <th className="px-5 py-2.5 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#218688]/18">
              {EXPENSES.map((e) => (
                <tr key={e.id}>
                  <td className="px-5 py-3 font-medium text-[#F2F7F9]">{e.title}</td>
                  <td className="px-5 py-3 text-xs text-[#B6D0C7]">{e.category}</td>
                  <td className="px-5 py-3 text-xs text-[#7E9F97]">{e.branch}</td>
                  <td className="px-5 py-3 text-xs tabular-nums text-[#7E9F97]">{e.date}</td>
                  <td className="px-5 py-3 text-right font-mono tabular-nums text-[#E36D73]">
                    {formatBDT(e.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === 'branches' && (
        <Card>
          <h3 className="text-sm font-semibold text-[#F2F7F9] mb-4">
            Branch Collection vs Outstanding Dues (Thousand BDT)
          </h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(33,134,136,0.18)" vertical={false} />
                <XAxis dataKey="name" stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#7E9F97" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0A1216', border: '1px solid #218688', fontSize: '12px' }} />
                <Bar dataKey="collected" fill="#7BD7CA" radius={[3, 3, 0, 0]} name="Collected (৳K)" />
                <Bar dataKey="due" fill="#E7AD52" radius={[3, 3, 0, 0]} name="Due (৳K)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      <Modal
        open={collectOpen}
        onClose={() => setCollectOpen(false)}
        title="Collect Student Payment"
        description="Generates an instant printable BDT money receipt."
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setCollectOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCollect}>
              Record & Print Receipt
            </Button>
          </>
        }
      >
        <form onSubmit={handleCollect} className="space-y-4">
          <Input
            label="Student Name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            required
          />
          <Input
            label="Amount (BDT)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
          <Select
            label="Payment Method"
            value={method}
            onChange={(e) => setMethod(e.target.value as InvoiceRecord['method'])}
            options={[
              { value: 'bKash', label: 'bKash Merchant' },
              { value: 'Nagad', label: 'Nagad' },
              { value: 'Bank', label: 'Bank Deposit' },
              { value: 'Cash', label: 'Branch Cash Desk' },
              { value: 'Card', label: 'Debit / Credit Card' },
            ]}
          />
        </form>
      </Modal>
    </div>
  );
};

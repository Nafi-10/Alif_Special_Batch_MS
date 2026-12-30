import React, { useState } from 'react';
import { Printer } from 'lucide-react';
import { InvoiceRecord } from '@/src/types/erp';
import { formatBDT } from '@/src/data/mockData';
import { Button, Modal } from '@/src/components/ui/Primitives';

export const ReceiptModal: React.FC<{
  invoice: InvoiceRecord | null;
  onClose: () => void;
  onPrinted: () => void;
}> = ({ invoice, onClose, onPrinted }) => {
  const [bilingual, setBilingual] = useState<'en' | 'bn'>('en');

  if (!invoice) return null;
  const due = Math.max(0, invoice.amount - invoice.paidAmount);

  return (
    <Modal
      open={Boolean(invoice)}
      onClose={onClose}
      title={bilingual === 'en' ? 'Money Receipt Preview' : 'মানি রিসিট প্রিভিউ'}
      description={`Receipt No. ${invoice.receiptNo}`}
      size="md"
      footer={
        <>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setBilingual((b) => (b === 'en' ? 'bn' : 'en'))}
          >
            {bilingual === 'en' ? 'বাংলা সংস্করণ' : 'English Version'}
          </Button>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button
            variant="primary"
            leftIcon={<Printer className="h-4 w-4" />}
            onClick={() => {
              onPrinted();
              window.print();
            }}
          >
            Print Receipt
          </Button>
        </>
      }
    >
      <div
        id="printable-receipt"
        className={`rounded-lg border border-[#218688]/40 bg-[#F4F8F8] text-[#0A1216] p-6 ${
          bilingual === 'bn' ? 'lang-bn' : ''
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#0A1F22]/15 pb-4">
          <div>
            <div className="text-lg font-bold tracking-tight text-[#0A1F22]">
              {bilingual === 'en' ? 'Shikhon University Coaching' : 'শিক্ষণ ইউনিভার্সিটি কোচিং'}
            </div>
            <div className="text-xs text-[#315256] mt-0.5">
              {invoice.branch} · +880 1711-223344 · accounts@shikhon.edu.bd
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs uppercase tracking-wider font-semibold text-[#0A1F22]">
              {bilingual === 'en' ? 'Money Receipt' : 'মানি রিসিট'}
            </div>
            <div className="text-xs font-mono mt-0.5 tabular-nums">{invoice.receiptNo}</div>
            <div className="text-[11px] text-[#315256] tabular-nums">{invoice.date}</div>
          </div>
        </div>

        {/* Student info */}
        <div className="grid grid-cols-2 gap-4 py-4 text-xs border-b border-[#0A1F22]/15">
          <div>
            <div className="text-[#4B6B6F]">
              {bilingual === 'en' ? 'Student Name' : 'শিক্ষার্থীর নাম'}
            </div>
            <div className="font-semibold text-[#0A1216] mt-0.5">{invoice.studentName}</div>
          </div>
          <div>
            <div className="text-[#4B6B6F]">{bilingual === 'en' ? 'Roll Number' : 'রোল নম্বর'}</div>
            <div className="font-mono font-semibold mt-0.5 tabular-nums">{invoice.roll}</div>
          </div>
          <div>
            <div className="text-[#4B6B6F]">{bilingual === 'en' ? 'Program / Course' : 'কোর্স'}</div>
            <div className="font-medium mt-0.5">{invoice.course}</div>
          </div>
          <div>
            <div className="text-[#4B6B6F]">
              {bilingual === 'en' ? 'Payment Method' : 'পরিশোধের মাধ্যম'}
            </div>
            <div className="font-medium mt-0.5">{invoice.method}</div>
          </div>
        </div>

        {/* Breakdown */}
        <table className="w-full text-xs mt-4">
          <thead>
            <tr className="border-b border-[#0A1F22]/15 text-[#4B6B6F]">
              <th className="py-2 text-left font-medium">
                {bilingual === 'en' ? 'Description' : 'বিবরণ'}
              </th>
              <th className="py-2 text-right font-medium">
                {bilingual === 'en' ? 'Amount (BDT)' : 'পরিমাণ (টাকা)'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#0A1F22]/10">
            <tr>
              <td className="py-2.5">{invoice.installment}</td>
              <td className="py-2.5 text-right font-mono tabular-nums">
                {formatBDT(invoice.amount)}
              </td>
            </tr>
            <tr>
              <td className="py-2.5 font-semibold">
                {bilingual === 'en' ? 'Total Paid' : 'পরিশোধিত'}
              </td>
              <td className="py-2.5 text-right font-mono font-semibold tabular-nums text-[#157355]">
                {formatBDT(invoice.paidAmount)}
              </td>
            </tr>
            <tr>
              <td className="py-2.5 text-[#4B6B6F]">
                {bilingual === 'en' ? 'Remaining Balance' : 'বকেয়া'}
              </td>
              <td className="py-2.5 text-right font-mono tabular-nums text-[#9B2C33]">
                {formatBDT(due)}
              </td>
            </tr>
          </tbody>
        </table>

        {/* Footer signature */}
        <div className="flex items-end justify-between mt-10 pt-3 text-[11px] text-[#4B6B6F]">
          <div>
            {bilingual === 'en'
              ? 'Computer-generated receipt. Valid with accounts seal.'
              : 'কম্পিউটার জেনারেটেড রিসিট।'}
          </div>
          <div className="text-center border-t border-[#0A1F22]/30 pt-1 px-4">
            {bilingual === 'en' ? 'Authorized Officer' : 'অনুমোদিত কর্মকর্তা'}
          </div>
        </div>
      </div>
    </Modal>
  );
};

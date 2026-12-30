import React, { useState } from 'react';
import { Check, CheckCircle2, FileScan, Upload } from 'lucide-react';
import { OMR_SCANS } from '@/src/data/mockData';
import { OmrScanRecord } from '@/src/types/erp';
import {
  Button,
  Card,
  FileUpload,
  StatusLabel,
} from '@/src/components/ui/Primitives';

const TEMPLATES = [
  { name: 'DGME MBBS 100-MCQ Standard', code: 'OMR-MED-100', cols: '4 × 25 bubbles', paper: 'A4 120gsm' },
  { name: 'DU Science A-Unit 60-MCQ', code: 'OMR-DUA-60', cols: '3 × 20 bubbles', paper: 'A4 100gsm' },
  { name: 'GST / CKRUET Engineering 100', code: 'OMR-ENG-100', cols: '4 × 25 bubbles', paper: 'A4 120gsm' },
];

export const OmrManager: React.FC<{ onToast: (title: string, desc?: string) => void }> = ({
  onToast,
}) => {
  const [scans, setScans] = useState<OmrScanRecord[]>(OMR_SCANS);
  const [activeId, setActiveId] = useState<string>(OMR_SCANS[1].id);
  const active = scans.find((s) => s.id === activeId) || scans[0];

  const handleOverride = (qNum: number, choice: string) => {
    setScans((prev) =>
      prev.map((s) => {
        if (s.id !== active.id) return s;
        const answers = s.answers.map((a) =>
          a.q === qNum ? { ...a, detected: choice, confidence: 100 } : a
        );
        const avgConf = answers.reduce((sum, a) => sum + a.confidence, 0) / answers.length;
        return { ...s, answers, confidence: Number(avgConf.toFixed(1)) };
      })
    );
    onToast('Bubble corrected', `Q${qNum} manually updated to option ${choice}.`);
  };

  const handleApprove = () => {
    setScans((prev) =>
      prev.map((s) => (s.id === active.id ? { ...s, status: 'Approved' } : s))
    );
    onToast('OMR sheet approved', `${active.studentName} (${active.detectedRoll}) published to results.`);
  };

  const correctCount = active.answers.filter((a) => a.detected === a.key).length;
  const wrongCount = active.answers.filter((a) => a.detected !== '?' && a.detected !== a.key).length;
  const rawScore = (correctCount - wrongCount * 0.25).toFixed(2);

  return (
    <div className="space-y-5">
      {/* Templates strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {TEMPLATES.map((t) => (
          <Card key={t.code} padding="sm" className="flex items-start justify-between gap-2">
            <div>
              <div className="font-mono text-[11px] text-[#7BD7CA]">{t.code}</div>
              <div className="text-[13px] font-medium text-[#F2F7F9] mt-0.5">{t.name}</div>
              <div className="text-[11px] text-[#7E9F97] mt-1">
                {t.cols} · {t.paper}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onToast('Template downloaded', `${t.code}.pdf ready for print.`)}
              className="text-xs text-[#7BD7CA] hover:underline cursor-pointer shrink-0"
            >
              PDF
            </button>
          </Card>
        ))}
      </div>

      {/* Upload dropzone */}
      <FileUpload
        title="Upload Scanned OMR Batch (TIFF / PDF / JPG)"
        subtitle="Auto-detects roll bubbles, question sets (A–D), and flags low-confidence marks for manual review"
        accept=".tiff,.tif,.pdf,.jpg,.png"
        onFileSelected={(file) => {
          const id = `omr-${Date.now()}`;
          const newScan: OmrScanRecord = {
            id,
            fileName: file,
            examTitle: 'MBBS Grand OMR Simulation 14',
            detectedRoll: 'MED-26-2290',
            studentName: 'Unverified Scan',
            branch: 'Dhaka Branch',
            confidence: 88.5,
            status: 'Needs Review',
            uploadedAt: 'Just now',
            answers: active.answers.map((a) => ({ ...a })),
          };
          setScans((prev) => [newScan, ...prev]);
          setActiveId(id);
          onToast('OMR scan queued', `${file} processed with 88.5% confidence.`);
        }}
      />

      {/* Split Scan Queue + Preview & Manual Correction */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <Card padding="none" className="xl:col-span-4">
          <div className="px-4 py-3 border-b border-[#218688]/25 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#F2F7F9]">Processing Queue</span>
            <span className="text-[11px] text-[#7E9F97] tabular-nums">{scans.length} sheets</span>
          </div>
          <div className="divide-y divide-[#218688]/18">
            {scans.map((s) => {
              const sel = s.id === active.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveId(s.id)}
                  className={`w-full text-left px-4 py-3 transition-surface cursor-pointer ${
                    sel ? 'bg-[#103236]' : 'hover:bg-[#103236]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#F2F7F9] truncate">
                      {s.studentName}
                    </span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        s.confidence >= 95
                          ? 'text-[#35B88A]'
                          : s.confidence >= 80
                          ? 'text-[#E7AD52]'
                          : 'text-[#E36D73]'
                      }`}
                    >
                      {s.confidence}%
                    </span>
                  </div>
                  <div className="text-[11px] text-[#7E9F97] mt-0.5 font-mono truncate">
                    {s.detectedRoll} · {s.fileName}
                  </div>
                  <div className="mt-1.5">
                    <StatusLabel
                      label={s.status}
                      tone={
                        s.status === 'Approved'
                          ? 'success'
                          : s.status === 'Needs Review'
                          ? 'warning'
                          : 'info'
                      }
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="xl:col-span-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#218688]/25">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#7BD7CA] font-mono">
                <FileScan className="h-3.5 w-3.5" />
                {active.fileName}
              </div>
              <h3 className="text-base font-semibold text-[#F2F7F9] mt-1">
                {active.studentName} — <span className="font-mono">{active.detectedRoll}</span>
              </h3>
              <p className="text-xs text-[#7E9F97]">
                {active.branch} · Detected confidence {active.confidence}% · Click any bubble below to manually override
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="text-right pr-2">
                <div className="text-[11px] text-[#7E9F97]">Preview Score</div>
                <div className="text-lg font-mono font-semibold text-[#7BD7CA] tabular-nums">
                  {rawScore} / {active.answers.length}
                </div>
              </div>
              <Button
                variant="primary"
                size="sm"
                leftIcon={active.status === 'Approved' ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />}
                onClick={handleApprove}
              >
                {active.status === 'Approved' ? 'Approved' : 'Approve & Publish'}
              </Button>
            </div>
          </div>

          {/* Interactive Bubble Sheet Inspection Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {active.answers.map((item) => {
              const lowConf = item.confidence < 75;
              const isCorrect = item.detected === item.key;
              return (
                <div
                  key={item.q}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-md border ${
                    lowConf
                      ? 'bg-[#E7AD52]/8 border-[#E7AD52]/55'
                      : 'bg-[#0A1216]/70 border-[#218688]/25'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#B6D0C7] w-6 tabular-nums">
                      {String(item.q).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {['A', 'B', 'C', 'D'].map((opt) => {
                        const chosen = item.detected === opt;
                        const isKey = item.key === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => handleOverride(item.q, opt)}
                            title={`Set Q${item.q} to ${opt}`}
                            className={`h-6 w-6 rounded-full text-[11px] font-mono font-semibold border cursor-pointer transition-surface ${
                              chosen
                                ? isKey
                                  ? 'bg-[#35B88A] border-[#35B88A] text-[#0A1216]'
                                  : 'bg-[#E36D73] border-[#E36D73] text-[#0A1216]'
                                : isKey
                                ? 'border-[#7BD7CA]/60 text-[#7BD7CA]'
                                : 'border-[#218688]/35 text-[#7E9F97] hover:border-[#7BD7CA]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="text-right font-mono text-[11px] tabular-nums">
                    <div className={lowConf ? 'text-[#E7AD52]' : 'text-[#7E9F97]'}>
                      {item.confidence.toFixed(0)}% conf.
                    </div>
                    <div className={isCorrect ? 'text-[#35B88A]' : 'text-[#E36D73]'}>
                      {item.detected === '?' ? 'Unclear' : isCorrect ? 'Match' : `Key: ${item.key}`}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#7E9F97] pt-1">
            <span>Amber rows indicate low-confidence or smudged bubbles requiring verification.</span>
            <span className="inline-flex items-center gap-1 text-[#B6D0C7]">
              <Upload className="h-3 w-3" /> Last scanned {active.uploadedAt}
            </span>
          </div>
        </Card>
      </div>
    </div>
  );
};

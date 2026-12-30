import React, { useState } from 'react';
import { Check, FileText } from 'lucide-react';
import { WRITTEN_SCRIPTS } from '@/src/data/mockData';
import { WrittenScript } from '@/src/types/erp';
import {
  Button,
  Card,
  StatusLabel,
} from '@/src/components/ui/Primitives';

export const WrittenEvaluator: React.FC<{ onToast: (title: string, desc?: string) => void }> = ({
  onToast,
}) => {
  const [scripts, setScripts] = useState<WrittenScript[]>(WRITTEN_SCRIPTS);
  const [activeId, setActiveId] = useState<string>(WRITTEN_SCRIPTS[0].id);
  const [page, setPage] = useState(1);

  const active = scripts.find((s) => s.id === activeId) || scripts[0];

  const updateSection = (secId: string, field: 'score' | 'comment', value: string) => {
    setScripts((prev) =>
      prev.map((sc) => {
        if (sc.id !== active.id) return sc;
        const sections = sc.sections.map((sec) => {
          if (sec.id !== secId) return sec;
          if (field === 'score') {
            const num = value === '' ? null : Math.min(sec.maxMarks, Math.max(0, Number(value)));
            return { ...sec, score: num };
          }
          return { ...sec, comment: value };
        });
        const total = sections.reduce((sum, x) => sum + (x.score || 0), 0);
        return { ...sc, sections, scoredMarks: total, status: sc.status === 'Pending' ? 'In Review' : sc.status };
      })
    );
  };

  const approveEvaluation = () => {
    setScripts((prev) =>
      prev.map((sc) => (sc.id === active.id ? { ...sc, status: 'Approved' } : sc))
    );
    onToast('Evaluation approved', `${active.studentName} final marks (${active.scoredMarks ?? 0}/${active.totalMarks}) saved.`);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
      {/* Script queue */}
      <Card padding="none" className="xl:col-span-3">
        <div className="px-4 py-3 border-b border-[#218688]/25 text-xs font-semibold text-[#F2F7F9]">
          Assigned Scripts ({scripts.length})
        </div>
        <div className="divide-y divide-[#218688]/18">
          {scripts.map((s) => {
            const sel = s.id === active.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setActiveId(s.id);
                  setPage(1);
                }}
                className={`w-full text-left px-4 py-3 transition-surface cursor-pointer ${
                  sel ? 'bg-[#103236]' : 'hover:bg-[#103236]/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#F2F7F9]">{s.studentName}</span>
                  <span className="font-mono text-xs text-[#7BD7CA] tabular-nums">
                    {s.scoredMarks !== null ? `${s.scoredMarks}/${s.totalMarks}` : '—'}
                  </span>
                </div>
                <div className="text-[11px] text-[#7E9F97] font-mono mt-0.5">{s.roll}</div>
                <div className="mt-1.5">
                  <StatusLabel
                    label={s.status}
                    tone={
                      s.status === 'Approved'
                        ? 'success'
                        : s.status === 'In Review'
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

      {/* Answer Script Preview */}
      <Card className="xl:col-span-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#218688]/25">
          <div className="flex items-center gap-2 text-xs font-medium text-[#F2F7F9]">
            <FileText className="h-4 w-4 text-[#7BD7CA]" />
            <span>
              Script Preview · Page {page} / {active.pages}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Button
              size="sm"
              variant="ghost"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Prev
            </Button>
            <Button
              size="sm"
              variant="ghost"
              disabled={page >= active.pages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>

        {/* Clean simulated scanned lined script sheet */}
        <div className="rounded-md bg-[#EBF1F2] text-[#173035] p-6 min-h-[380px] border border-[#218688]/40 space-y-4 font-mono text-xs">
          <div className="flex justify-between border-b border-[#173035]/20 pb-2 text-[11px]">
            <span>{active.examTitle}</span>
            <span>Roll: {active.roll}</span>
          </div>
          <div className="space-y-3 pt-1 leading-relaxed">
            <div className="font-semibold">Answer to Q{Math.min(4, Math.ceil(page / 2))}:</div>
            <p className="border-b border-[#173035]/15 pb-1.5">
              Given initial velocity v₀ = 40 m/s, launch angle θ = 30°
            </p>
            <p className="border-b border-[#173035]/15 pb-1.5">
              Horizontal component: vₓ = v₀ cos(30°) = 20√3 m/s
            </p>
            <p className="border-b border-[#173035]/15 pb-1.5">
              Vertical component: vᵧ = v₀ sin(30°) = 20 m/s
            </p>
            <p className="border-b border-[#173035]/15 pb-1.5">
              Time of flight T = (2 v₀ sin θ) / g = 40 / 9.8 ≈ 4.08 s
            </p>
            <p className="border-b border-[#173035]/15 pb-1.5">
              Horizontal range R = vₓ × T = 34.64 × 4.08 ≈ 141.33 m
            </p>
            <div className="mt-6 pt-3 border-t border-dashed border-[#173035]/30 text-[11px] text-[#356268]">
              Scanned {active.submittedAt} · Evaluator: {active.evaluator}
            </div>
          </div>
        </div>
      </Card>

      {/* Marks entry panel */}
      <Card className="xl:col-span-4 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#218688]/25">
          <div>
            <h3 className="text-sm font-semibold text-[#F2F7F9]">Question-wise Marks</h3>
            <p className="text-[11px] text-[#7E9F97]">{active.studentName}</p>
          </div>
          <div className="text-right">
            <div className="text-[11px] text-[#7E9F97]">Total</div>
            <div className="text-xl font-mono font-semibold text-[#7BD7CA] tabular-nums">
              {active.scoredMarks ?? 0} / {active.totalMarks}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {active.sections.map((sec) => (
            <div
              key={sec.id}
              className="p-3 rounded-md bg-[#0A1216] border border-[#218688]/25 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-medium text-[#F2F7F9] leading-snug">{sec.label}</span>
                <div className="flex items-center gap-1 shrink-0">
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    max={sec.maxMarks}
                    value={sec.score ?? ''}
                    placeholder="—"
                    onChange={(e) => updateSection(sec.id, 'score', e.target.value)}
                    className="w-14 h-7 px-2 rounded bg-[#0C272A] border border-[#218688]/45 text-right font-mono text-xs text-[#7BD7CA] tabular-nums focus:border-[#7BD7CA] focus:outline-none"
                  />
                  <span className="text-[11px] text-[#7E9F97] font-mono tabular-nums">
                    /{sec.maxMarks}
                  </span>
                </div>
              </div>
              <input
                type="text"
                placeholder="Add evaluator feedback..."
                value={sec.comment}
                onChange={(e) => updateSection(sec.id, 'comment', e.target.value)}
                className="w-full h-7 px-2.5 rounded bg-[#0C272A]/60 border border-[#218688]/20 text-[11px] text-[#B6D0C7] placeholder:text-[#5F8078] focus:border-[#7BD7CA] focus:outline-none"
              />
            </div>
          ))}
        </div>

        <Button
          variant="primary"
          className="w-full"
          leftIcon={<Check className="h-4 w-4" />}
          onClick={approveEvaluation}
        >
          {active.status === 'Approved' ? 'Approved & Published' : 'Approve Evaluation'}
        </Button>
      </Card>
    </div>
  );
};

import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Send,
  X,
} from 'lucide-react';
import { QUESTION_BANK } from '@/src/data/mockData';
import { Button, ConfirmDialog, StatusLabel } from '@/src/components/ui/Primitives';

const OPTION_KEYS = ['A', 'B', 'C', 'D'];

export const OnlineMcqRunner: React.FC<{
  title?: string;
  durationSec?: number;
  negativeMark?: number;
  onExit: () => void;
}> = ({
  title = 'Engineering Weekly Model Test 08 — Online MCQ',
  durationSec = 2400,
  negativeMark = 0.25,
  onExit,
}) => {
  const questions = useMemo(
    () => QUESTION_BANK.filter((q) => q.type === 'MCQ'),
    []
  );
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(durationSec);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [imgErr, setImgErr] = useState(false);

  useEffect(() => {
    if (submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setSubmitted(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [submitted]);

  const current = questions[index];
  const answeredCount = Object.keys(answers).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const unansweredCount = questions.length - answeredCount;

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const urgent = secondsLeft < 300;

  const result = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    questions.forEach((q) => {
      const a = answers[q.id];
      if (a === undefined) return;
      if (a === q.correctIndex) correct += 1;
      else wrong += 1;
    });
    const raw = correct * 5 - wrong * negativeMark;
    const max = questions.length * 5;
    return { correct, wrong, skipped: questions.length - correct - wrong, score: Math.max(0, raw), max };
  }, [answers, negativeMark, questions]);

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0A1216] text-[#F2F7F9] flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-2xl bg-[#0C272A] border border-[#218688]/45 rounded-lg p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <StatusLabel label="Examination Submitted" tone="success" subtleBox />
              <h1 className="text-2xl font-semibold mt-3">{title}</h1>
              <p className="text-xs text-[#B6D0C7] mt-1">
                Response sheet saved and scored instantly with −{negativeMark} negative marking.
              </p>
            </div>
            <CheckCircle2 className="h-8 w-8 text-[#35B88A] shrink-0" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-4 rounded-md bg-[#0A1216] border border-[#218688]/25">
              <div className="text-[11px] text-[#7E9F97]">Net Score</div>
              <div className="text-2xl font-semibold text-[#7BD7CA] font-mono tabular-nums mt-1">
                {result.score.toFixed(2)}
              </div>
              <div className="text-[11px] text-[#7E9F97] tabular-nums">of {result.max}</div>
            </div>
            <div className="p-4 rounded-md bg-[#0A1216] border border-[#218688]/25">
              <div className="text-[11px] text-[#7E9F97]">Correct</div>
              <div className="text-2xl font-semibold text-[#35B88A] font-mono tabular-nums mt-1">
                {result.correct}
              </div>
            </div>
            <div className="p-4 rounded-md bg-[#0A1216] border border-[#218688]/25">
              <div className="text-[11px] text-[#7E9F97]">Incorrect</div>
              <div className="text-2xl font-semibold text-[#E36D73] font-mono tabular-nums mt-1">
                {result.wrong}
              </div>
            </div>
            <div className="p-4 rounded-md bg-[#0A1216] border border-[#218688]/25">
              <div className="text-[11px] text-[#7E9F97]">Unanswered</div>
              <div className="text-2xl font-semibold text-[#B6D0C7] font-mono tabular-nums mt-1">
                {result.skipped}
              </div>
            </div>
          </div>

          <div className="max-h-56 overflow-y-auto border border-[#218688]/25 rounded-md divide-y divide-[#218688]/18 text-xs">
            {questions.map((q, idx) => {
              const chosen = answers[q.id];
              const isOk = chosen === q.correctIndex;
              return (
                <div key={q.id} className="px-4 py-2.5 flex items-center justify-between gap-3 bg-[#0A1216]/60">
                  <div className="truncate text-[#B6D0C7]">
                    <span className="font-mono text-[#F2F7F9] mr-2">Q{idx + 1}.</span>
                    {q.prompt}
                  </div>
                  <span
                    className={`shrink-0 font-mono tabular-nums ${
                      chosen === undefined
                        ? 'text-[#7E9F97]'
                        : isOk
                        ? 'text-[#35B88A]'
                        : 'text-[#E36D73]'
                    }`}
                  >
                    {chosen === undefined
                      ? 'Skipped'
                      : isOk
                      ? `Correct (${OPTION_KEYS[chosen]})`
                      : `Wrong (${OPTION_KEYS[chosen]} → ${OPTION_KEYS[q.correctIndex || 0]})`}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end">
            <Button variant="primary" onClick={onExit}>
              Return to Portal
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A1216] text-[#F2F7F9] flex flex-col">
      {/* Distraction-free exam header */}
      <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 bg-[#0A1F22] border-b border-[#218688]/35 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onExit}
            aria-label="Exit exam"
            className="h-8 w-8 rounded-md border border-[#218688]/35 hover:border-[#218688] flex items-center justify-center text-[#B6D0C7] hover:text-[#F2F7F9] cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <div className="text-[13px] font-semibold truncate">{title}</div>
            <div className="text-[11px] text-[#7E9F97] tabular-nums hidden sm:block">
              {questions.length} MCQs · +5.0 / −{negativeMark} marks · Auto-save enabled
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div
            className={`inline-flex items-center gap-2 px-3 h-9 rounded-md border font-mono text-sm font-semibold tabular-nums ${
              urgent
                ? 'bg-[#E36D73]/15 border-[#E36D73]/60 text-[#F29BA0]'
                : 'bg-[#0C272A] border-[#218688]/55 text-[#7BD7CA]'
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>
              {mm}:{ss}
            </span>
          </div>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Send className="h-3.5 w-3.5" />}
            onClick={() => setConfirmOpen(true)}
          >
            Submit Exam
          </Button>
        </div>
      </header>

      {/* Main layout */}
      <div className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question area */}
        <div className="lg:col-span-8 bg-[#0C272A] border border-[#218688]/35 rounded-lg p-5 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#218688]/25">
            <div className="flex items-center gap-2.5 text-xs">
              <span className="font-mono font-semibold text-[#7BD7CA] tabular-nums">
                Question {index + 1} of {questions.length}
              </span>
              <span className="text-[#218688]">·</span>
              <span className="text-[#B6D0C7]">{current.subject}</span>
              <span className="text-[#218688]">·</span>
              <span className="text-[#7E9F97]">{current.chapter}</span>
            </div>
            <button
              type="button"
              onClick={() =>
                setFlagged((prev) => ({ ...prev, [current.id]: !prev[current.id] }))
              }
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md border transition-surface cursor-pointer ${
                flagged[current.id]
                  ? 'bg-[#E7AD52]/15 border-[#E7AD52]/55 text-[#E7AD52]'
                  : 'border-[#218688]/30 text-[#B6D0C7] hover:text-[#F2F7F9]'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              {flagged[current.id] ? 'Marked for Review' : 'Mark for Review'}
            </button>
          </div>

          <div className="text-[15px] sm:text-base leading-relaxed text-[#F2F7F9] font-medium">
            {current.prompt}
          </div>

          {current.image && !imgErr && (
            <div className="rounded-md overflow-hidden border border-[#218688]/40 bg-[#0A1F22]">
              <img
                src={current.image}
                alt="Wheatstone bridge circuit schematic diagram"
                referrerPolicy="no-referrer"
                onError={() => setImgErr(true)}
                className="w-full max-h-[280px] object-contain mx-auto"
              />
            </div>
          )}

          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {current.options?.map((opt, oi) => {
              const selected = answers[current.id] === oi;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: oi }))}
                  className={`flex items-center gap-3 p-4 rounded-md border text-left transition-surface cursor-pointer ${
                    selected
                      ? 'bg-[#7BD7CA]/12 border-[#7BD7CA] text-[#F2F7F9]'
                      : 'bg-[#0A1216]/75 border-[#218688]/30 text-[#B6D0C7] hover:border-[#218688]/70 hover:text-[#F2F7F9]'
                  }`}
                >
                  <span
                    className={`h-7 w-7 rounded font-mono text-xs font-semibold flex items-center justify-center shrink-0 border ${
                      selected
                        ? 'bg-[#7BD7CA] border-[#7BD7CA] text-[#0A1216]'
                        : 'bg-[#0C272A] border-[#218688]/40 text-[#B6D0C7]'
                    }`}
                  >
                    {OPTION_KEYS[oi]}
                  </span>
                  <span className="text-sm font-medium">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#218688]/25">
            <Button
              variant="secondary"
              disabled={index === 0}
              leftIcon={<ChevronLeft className="h-4 w-4" />}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
            >
              Previous
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={answers[current.id] === undefined}
              onClick={() =>
                setAnswers((prev) => {
                  const next = { ...prev };
                  delete next[current.id];
                  return next;
                })
              }
            >
              Clear Response
            </Button>
            {index < questions.length - 1 ? (
              <Button
                variant="primary"
                rightIcon={<ChevronRight className="h-4 w-4" />}
                onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}
              >
                Next Question
              </Button>
            ) : (
              <Button variant="primary" onClick={() => setConfirmOpen(true)}>
                Finish & Submit
              </Button>
            )}
          </div>
        </div>

        {/* Question Palette Sidebar */}
        <aside className="lg:col-span-4 bg-[#0C272A] border border-[#218688]/35 rounded-lg p-5 space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-[#F2F7F9]">Question Navigator</h2>
            <p className="text-xs text-[#7E9F97] mt-0.5 tabular-nums">
              {answeredCount} answered · {unansweredCount} remaining · {flaggedCount} flagged
            </p>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, i) => {
              const isCurr = i === index;
              const isAns = answers[q.id] !== undefined;
              const isFlag = Boolean(flagged[q.id]);
              const cls = isFlag
                ? 'bg-[#E7AD52]/20 border-[#E7AD52] text-[#E7AD52]'
                : isAns
                ? 'bg-[#7BD7CA] border-[#7BD7CA] text-[#0A1216]'
                : 'bg-[#0A1216] border-[#218688]/35 text-[#B6D0C7] hover:border-[#218688]';
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-10 rounded-md font-mono text-xs font-semibold tabular-nums border cursor-pointer transition-surface ${cls} ${
                    isCurr ? 'ring-2 ring-[#3BDFDE] ring-offset-2 ring-offset-[#0C272A]' : ''
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#218688]/25 grid grid-cols-2 gap-2.5 text-[11px] text-[#B6D0C7]">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-[3px] bg-[#7BD7CA]" /> Answered
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-[3px] bg-[#0A1216] border border-[#218688]/45" /> Unanswered
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-[3px] bg-[#E7AD52]/30 border border-[#E7AD52]" /> Marked Review
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-[3px] border-2 border-[#3BDFDE]" /> Current
            </div>
          </div>
        </aside>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => setSubmitted(true)}
        title="Submit Examination?"
        message={`You have answered ${answeredCount} of ${questions.length} questions (${flaggedCount} marked for review). Once submitted, your response sheet cannot be changed.`}
        confirmLabel="Submit Now"
      />
    </div>
  );
};

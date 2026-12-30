import React, { useState } from 'react';
import { Play, Plus } from 'lucide-react';
import { EXAMS, QUESTION_BANK, STUDENTS } from '@/src/data/mockData';
import { ExamItem } from '@/src/types/erp';
import {
  Button,
  Card,
  PageHeader,
  StatCard,
  StatusLabel,
  Tabs,
} from '@/src/components/ui/Primitives';
import { OmrManager } from '@/src/components/exams/OmrManager';
import { WrittenEvaluator } from '@/src/components/exams/WrittenEvaluator';
import { ExamWizardModal } from '@/src/components/exams/ExamWizardModal';

const EXAM_HALLS = [
  { hall: 'Auditorium B (Dhaka)', rollRange: 'MED-26-2001 — MED-26-2120', seats: 120, setDist: 'A/B/C/D', present: 114, sheets: 'Collected' },
  { hall: 'Room 402 (Dhaka)', rollRange: 'ENG-26-1001 — ENG-26-1076', seats: 76, setDist: 'A/B', present: 72, sheets: 'Collected' },
  { hall: 'Room 204 (Khulna)', rollRange: 'DUK-26-1150 — DUK-26-1208', seats: 58, setDist: 'A/B/C/D', present: 55, sheets: 'In Transit' },
  { hall: 'Room 301 (Rajshahi)', rollRange: 'GST-26-3050 — GST-26-3102', seats: 52, setDist: 'A/B', present: 49, sheets: 'Collected' },
];

export const ExamsView: React.FC<{
  onLaunchMcq: (title?: string) => void;
  onToast: (title: string, desc?: string) => void;
}> = ({ onLaunchMcq, onToast }) => {
  const [tab, setTab] = useState('schedule');
  const [exams, setExams] = useState<ExamItem[]>(EXAMS);
  const [wizardOpen, setWizardOpen] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Examination Management"
        description="Unified suite for Online MCQ, Physical MCQ halls, OMR scanning & manual correction, written evaluation, and merit lists."
        actions={
          <>
            <Button
              variant="outline"
              leftIcon={<Play className="h-3.5 w-3.5" />}
              onClick={() => onLaunchMcq('Engineering Weekly Model Test 08')}
            >
              Preview Online MCQ
            </Button>
            <Button
              variant="primary"
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={() => setWizardOpen(true)}
            >
              Create Exam
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Scheduled Exams" value={String(exams.length)} hint="1 live today" />
        <StatCard label="OMR Pending Review" value="2" deltaTone="neutral" hint="Low-confidence bubbles" />
        <StatCard label="Written Scripts Queue" value="3" hint="Assigned to faculty" />
        <StatCard label="Question Bank" value="1,480+" hint="11 featured items loaded" />
      </div>

      <Tabs
        activeId={tab}
        onChange={setTab}
        items={[
          { id: 'schedule', label: 'Dashboard & Schedule', count: exams.length },
          { id: 'omr', label: 'OMR Management' },
          { id: 'written', label: 'Written Evaluation' },
          { id: 'physical', label: 'Physical MCQ Halls' },
          { id: 'qbank', label: 'Question Bank', count: QUESTION_BANK.length },
          { id: 'merit', label: 'Merit List' },
        ]}
      />

      {tab === 'schedule' && (
        <div className="space-y-3">
          {exams.map((ex) => (
            <Card
              key={ex.id}
              className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:border-[#218688]/65 transition-surface"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono text-[#7BD7CA]">{ex.code}</span>
                  <span className="text-[#218688]">·</span>
                  <span className="text-[#B6D0C7]">{ex.type}</span>
                  <span className="text-[#218688]">·</span>
                  <span className="text-[#7E9F97]">{ex.course}</span>
                </div>
                <h3 className="text-[15px] font-semibold text-[#F2F7F9]">{ex.title}</h3>
                <div className="text-xs text-[#7E9F97] tabular-nums">
                  {ex.date} at {ex.time} · {ex.durationMin} min · {ex.totalMarks} marks (−{ex.negativeMark}) · {ex.registered} registered
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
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
                {ex.type === 'Online MCQ' && (
                  <Button
                    size="sm"
                    variant="primary"
                    leftIcon={<Play className="h-3.5 w-3.5" />}
                    onClick={() => onLaunchMcq(ex.title)}
                  >
                    Launch
                  </Button>
                )}
                {ex.type === 'OMR' && (
                  <Button size="sm" variant="secondary" onClick={() => setTab('omr')}>
                    Open OMR
                  </Button>
                )}
                {ex.type === 'Written' && (
                  <Button size="sm" variant="secondary" onClick={() => setTab('written')}>
                    Evaluate
                  </Button>
                )}
                {ex.type === 'Physical MCQ' && (
                  <Button size="sm" variant="secondary" onClick={() => setTab('physical')}>
                    Hall Plan
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'omr' && <OmrManager onToast={onToast} />}

      {tab === 'written' && <WrittenEvaluator onToast={onToast} />}

      {tab === 'physical' && (
        <Card padding="none" className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="bg-[#0A1216] border-b border-[#218688]/25 text-[11px] text-[#B6D0C7]">
              <tr>
                <th className="px-5 py-2.5">Exam Hall</th>
                <th className="px-5 py-2.5">Roll Range</th>
                <th className="px-5 py-2.5 text-center">Paper Sets</th>
                <th className="px-5 py-2.5 text-right">Attendance</th>
                <th className="px-5 py-2.5 text-right">Answer Sheets</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#218688]/18">
              {EXAM_HALLS.map((h) => (
                <tr key={h.hall}>
                  <td className="px-5 py-3 font-medium text-[#F2F7F9]">{h.hall}</td>
                  <td className="px-5 py-3 font-mono text-xs text-[#B6D0C7] tabular-nums">{h.rollRange}</td>
                  <td className="px-5 py-3 text-center text-xs text-[#7BD7CA]">{h.setDist}</td>
                  <td className="px-5 py-3 text-right tabular-nums text-xs">
                    {h.present} / {h.seats}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <StatusLabel
                      label={h.sheets}
                      tone={h.sheets === 'Collected' ? 'success' : 'warning'}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === 'qbank' && (
        <div className="space-y-3">
          {QUESTION_BANK.map((q) => (
            <Card key={q.id} className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[#7BD7CA]">{q.code}</span>
                  <span className="text-[#218688]">·</span>
                  <span className="text-[#F2F7F9]">{q.subject}</span>
                  <span className="text-[#218688]">·</span>
                  <span className="text-[#7E9F97]">{q.chapter}</span>
                </div>
                <span className="text-[#B6D0C7] tabular-nums">
                  {q.type} · {q.difficulty} · {q.marks} marks · Used {q.usedCount}×
                </span>
              </div>
              <p className="text-[13px] text-[#F2F7F9] leading-relaxed">{q.prompt}</p>
              {q.explanation && (
                <p className="text-xs text-[#7E9F97]">Solution: {q.explanation}</p>
              )}
            </Card>
          ))}
        </div>
      )}

      {tab === 'merit' && (
        <Card padding="none" className="overflow-x-auto">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#218688]/25">
            <span className="text-sm font-semibold text-[#F2F7F9]">
              Combined Merit List — Session 2025–26
            </span>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onToast('Merit list exported', 'Published rank PDF downloaded.')}
            >
              Export Merit PDF
            </Button>
          </div>
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="bg-[#0A1216] border-b border-[#218688]/25 text-[11px] text-[#B6D0C7]">
              <tr>
                <th className="px-5 py-2.5">Rank</th>
                <th className="px-5 py-2.5">Roll</th>
                <th className="px-5 py-2.5">Student</th>
                <th className="px-5 py-2.5">Branch</th>
                <th className="px-5 py-2.5">Program</th>
                <th className="px-5 py-2.5 text-right">Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#218688]/18">
              {[...STUDENTS]
                .sort((a, b) => a.meritRank - b.meritRank)
                .map((s) => (
                  <tr key={s.id}>
                    <td className="px-5 py-2.5 font-mono font-semibold text-[#7BD7CA] tabular-nums">
                      #{s.meritRank}
                    </td>
                    <td className="px-5 py-2.5 font-mono text-xs text-[#B6D0C7] tabular-nums">
                      {s.roll}
                    </td>
                    <td className="px-5 py-2.5 font-medium text-[#F2F7F9]">{s.name}</td>
                    <td className="px-5 py-2.5 text-xs text-[#7E9F97]">{s.branchName}</td>
                    <td className="px-5 py-2.5 text-xs text-[#B6D0C7]">{s.course}</td>
                    <td className="px-5 py-2.5 text-right font-mono font-semibold text-[#F2F7F9] tabular-nums">
                      {s.avgExamScore.toFixed(1)}%
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </Card>
      )}

      <ExamWizardModal
        open={wizardOpen}
        onClose={() => setWizardOpen(false)}
        onCreate={(ex) => {
          setExams((prev) => [ex, ...prev]);
          onToast('Exam published', `${ex.title} scheduled for ${ex.date}.`);
        }}
      />
    </div>
  );
};

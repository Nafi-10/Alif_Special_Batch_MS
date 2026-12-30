import React, { useState } from 'react';
import { BRANCHES, COURSES, QUESTION_BANK } from '@/src/data/mockData';
import { ExamItem } from '@/src/types/erp';
import {
  Button,
  Checkbox,
  Input,
  Modal,
  Select,
  Stepper,
} from '@/src/components/ui/Primitives';

const STEPS = ['Basic Info', 'Pattern', 'Questions', 'Schedule', 'Publish'];

export const ExamWizardModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onCreate: (exam: ExamItem) => void;
}> = ({ open, onClose, onCreate }) => {
  const [step, setStep] = useState(0);
  const [title, setTitle] = useState('Physics & Chemistry Grand Test 09');
  const [course, setCourse] = useState(COURSES[0].name);
  const [type, setType] = useState<ExamItem['type']>('Online MCQ');
  const [duration, setDuration] = useState('60');
  const [totalMarks, setTotalMarks] = useState('100');
  const [negMark, setNegMark] = useState('0.25');
  const [date, setDate] = useState('2027-01-03');
  const [selectedQ, setSelectedQ] = useState<string[]>([QUESTION_BANK[0].id, QUESTION_BANK[1].id, QUESTION_BANK[2].id]);
  const [selectedBranches, setSelectedBranches] = useState<string[]>(['Dhaka Branch', 'Khulna Branch']);

  const handlePublish = () => {
    const newExam: ExamItem = {
      id: `ex-${Date.now()}`,
      code: `MT-${Math.floor(10 + Math.random() * 89)}`,
      title,
      course,
      subject: 'Combined Science',
      type,
      date,
      time: '10:00 AM',
      durationMin: Number(duration) || 60,
      totalMarks: Number(totalMarks) || 100,
      negativeMark: Number(negMark) || 0,
      questions: selectedQ.length,
      branches: selectedBranches,
      registered: 420,
      appeared: 0,
      status: 'Upcoming',
    };
    onCreate(newExam);
    setStep(0);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Create Examination"
      description="Multi-step wizard for Online MCQ, Physical MCQ, OMR, and Written exams."
      size="lg"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          {step > 0 && (
            <Button variant="secondary" onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
          )}
          {step < STEPS.length - 1 ? (
            <Button variant="primary" onClick={() => setStep((s) => s + 1)}>
              Continue
            </Button>
          ) : (
            <Button variant="primary" onClick={handlePublish}>
              Publish Exam
            </Button>
          )}
        </>
      }
    >
      <div className="space-y-6">
        <Stepper steps={STEPS} current={step} onSelect={setStep} />

        {step === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Input label="Examination Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <Select
              label="Program / Course"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              options={COURSES.map((c) => ({ value: c.name, label: c.name }))}
            />
            <Select
              label="Examination Method"
              value={type}
              onChange={(e) => setType(e.target.value as ExamItem['type'])}
              options={[
                { value: 'Online MCQ', label: 'Online MCQ' },
                { value: 'Physical MCQ', label: 'Physical MCQ' },
                { value: 'OMR', label: 'OMR Examination' },
                { value: 'Written', label: 'Written Examination' },
              ]}
            />
          </div>
        )}

        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input label="Duration (Minutes)" type="number" value={duration} onChange={(e) => setDuration(e.target.value)} />
            <Input label="Total Marks" type="number" value={totalMarks} onChange={(e) => setTotalMarks(e.target.value)} />
            <Input label="Negative Mark / Wrong" value={negMark} onChange={(e) => setNegMark(e.target.value)} />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {QUESTION_BANK.slice(0, 8).map((q) => {
              const checked = selectedQ.includes(q.id);
              return (
                <div
                  key={q.id}
                  className="p-3 rounded-md bg-[#0A1216] border border-[#218688]/25 flex items-start justify-between gap-3"
                >
                  <Checkbox
                    checked={checked}
                    onChange={(c) =>
                      setSelectedQ((prev) => (c ? [...prev, q.id] : prev.filter((id) => id !== q.id)))
                    }
                    label={`${q.code} — ${q.prompt.slice(0, 72)}...`}
                  />
                  <span className="text-[11px] text-[#7BD7CA] shrink-0">{q.difficulty}</span>
                </div>
              );
            })}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <Input label="Exam Date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            <div className="space-y-2">
              <div className="text-xs font-medium text-[#B6D0C7]">Participating Branches</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {BRANCHES.map((b) => {
                  const checked = selectedBranches.includes(b.name);
                  return (
                    <Checkbox
                      key={b.id}
                      checked={checked}
                      onChange={(c) =>
                        setSelectedBranches((prev) =>
                          c ? [...prev, b.name] : prev.filter((x) => x !== b.name)
                        )
                      }
                      label={b.name}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="p-4 rounded-md bg-[#0A1216] border border-[#218688]/30 space-y-2 text-xs">
            <div className="text-sm font-semibold text-[#F2F7F9]">{title}</div>
            <div className="text-[#B6D0C7]">{course} · {type}</div>
            <div className="text-[#7E9F97] tabular-nums">
              {date} · {duration} min · {totalMarks} marks (−{negMark} neg) · {selectedQ.length} questions selected
            </div>
            <div className="text-[#7E9F97]">Branches: {selectedBranches.join(', ')}</div>
          </div>
        )}
      </div>
    </Modal>
  );
};

import React, { useState } from 'react';
import { BookOpen, ChevronRight, FileText, Plus } from 'lucide-react';
import { BATCHES, COURSES, TEACHERS, formatBDT } from '@/src/data/mockData';
import { BatchItem } from '@/src/types/erp';
import {
  Button,
  Card,
  Modal,
  PageHeader,
  Select,
  StatusLabel,
  Tabs,
} from '@/src/components/ui/Primitives';

const SYLLABUS_TREE = [
  {
    subject: 'Physics (1st & 2nd Paper)',
    chapters: [
      { name: 'Current Electricity', topics: ['Ohm’s Law', 'Kirchhoff’s Laws', 'Wheatstone Bridge', 'Potentiometer'], materials: 6 },
      { name: 'Newtonian Mechanics', topics: ['Projectile Motion', 'Moment of Inertia', 'Torque & Angular Momentum'], materials: 5 },
      { name: 'Geometric Optics', topics: ['Thin Lens Equation', 'Prism Deviation', 'Optical Instruments'], materials: 4 },
    ],
  },
  {
    subject: 'Chemistry (1st & 2nd Paper)',
    chapters: [
      { name: 'Organic Chemistry', topics: ['Isomerism', 'SN1 / SN2 Mechanisms', 'Aldehydes & Ketones'], materials: 9 },
      { name: 'Chemical Equilibrium', topics: ['Kp & Kc Relations', 'Buffer Solutions', 'pH Calculation'], materials: 5 },
    ],
  },
  {
    subject: 'Higher Mathematics',
    chapters: [
      { name: 'Differential Calculus', topics: ['Limits', 'Chain Rule', 'Maxima & Minima'], materials: 7 },
      { name: 'Matrices & Determinants', topics: ['Inverse Matrix', 'Cramer’s Rule', 'Singular Matrices'], materials: 4 },
    ],
  },
];

export const AcademicsView: React.FC<{ onToast: (title: string, desc?: string) => void }> = ({
  onToast,
}) => {
  const [tab, setTab] = useState('batches');
  const [batches, setBatches] = useState<BatchItem[]>(BATCHES);
  const [assignBatch, setAssignBatch] = useState<BatchItem | null>(null);
  const [selectedTeacher, setSelectedTeacher] = useState(TEACHERS[0].name);
  const [expandedSubject, setExpandedSubject] = useState(SYLLABUS_TREE[0].subject);

  const handleAssignTeacher = () => {
    if (!assignBatch) return;
    setBatches((prev) =>
      prev.map((b) => (b.id === assignBatch.id ? { ...b, teacher: selectedTeacher } : b))
    );
    onToast('Teacher assigned', `${selectedTeacher} assigned to ${assignBatch.name}.`);
    setAssignBatch(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Academic & Batch Management"
        description="Configure admission courses, chapter hierarchies, lecture materials, and batch teacher allocations."
        actions={
          <Button
            variant="primary"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => onToast('New batch modal', 'Batch creation flow opened.')}
          >
            New Batch
          </Button>
        }
      />

      <Tabs
        activeId={tab}
        onChange={setTab}
        items={[
          { id: 'batches', label: 'Batches & Allocation', count: batches.length },
          { id: 'courses', label: 'Courses & Programs', count: COURSES.length },
          { id: 'syllabus', label: 'Subjects & Chapters' },
          { id: 'materials', label: 'Course Materials' },
        ]}
      />

      {tab === 'batches' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {batches.map((b) => {
            const pct = Math.round((b.students / b.capacity) * 100);
            return (
              <Card key={b.id} className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-mono text-[11px] text-[#7BD7CA]">{b.code}</div>
                    <h3 className="text-[15px] font-semibold text-[#F2F7F9]">{b.name}</h3>
                    <div className="text-xs text-[#7E9F97] mt-0.5">
                      {b.course} · {b.branch}
                    </div>
                  </div>
                  <StatusLabel
                    label={b.status}
                    tone={b.status === 'Running' ? 'success' : 'info'}
                  />
                </div>
                <div className="space-y-1.5 text-xs text-[#B6D0C7]">
                  <div>Schedule: <span className="text-[#F2F7F9]">{b.schedule}</span></div>
                  <div>Mode / Room: <span className="text-[#F2F7F9]">{b.mode} · {b.room}</span></div>
                  <div>Lead Faculty: <span className="text-[#F2F7F9]">{b.teacher}</span></div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] text-[#B6D0C7] mb-1">
                    <span>Seat Occupancy</span>
                    <span className="tabular-nums">
                      {b.students} / {b.capacity} ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#0A1216] overflow-hidden">
                    <div className="h-full bg-[#7BD7CA] rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <div className="flex justify-end pt-1">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setAssignBatch(b);
                      setSelectedTeacher(b.teacher);
                    }}
                  >
                    Assign Teacher
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {tab === 'courses' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {COURSES.map((c) => (
            <Card key={c.id} className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-[11px] text-[#7BD7CA]">{c.code}</span>
                  <h3 className="text-[15px] font-semibold text-[#F2F7F9]">{c.name}</h3>
                  <div className="text-xs text-[#7E9F97]">
                    {c.category} · {c.duration} · {c.mode}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-base font-semibold text-[#7BD7CA] tabular-nums">
                    {formatBDT(c.totalFee)}
                  </div>
                  <div className="text-[11px] text-[#7E9F97] tabular-nums">
                    {c.enrolled} enrolled · {c.batches} batches
                  </div>
                </div>
              </div>
              <div className="pt-2 border-t border-[#218688]/20 text-xs text-[#B6D0C7]">
                Subjects: {c.subjects.join(' · ')}
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'syllabus' && (
        <div className="space-y-3">
          {SYLLABUS_TREE.map((sub) => {
            const open = expandedSubject === sub.subject;
            return (
              <Card key={sub.subject} padding="none">
                <button
                  type="button"
                  onClick={() => setExpandedSubject(open ? '' : sub.subject)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-[#103236]/60 cursor-pointer transition-surface"
                >
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="h-4 w-4 text-[#7BD7CA]" />
                    <span className="text-sm font-semibold text-[#F2F7F9]">{sub.subject}</span>
                    <span className="text-xs text-[#7E9F97] tabular-nums">
                      {sub.chapters.length} chapters
                    </span>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 text-[#7E9F97] transition-transform ${open ? 'rotate-90' : ''}`}
                  />
                </button>
                {open && (
                  <div className="border-t border-[#218688]/20 divide-y divide-[#218688]/18">
                    {sub.chapters.map((ch) => (
                      <div key={ch.name} className="px-5 py-3.5 bg-[#0A1216]/50">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#F2F7F9]">{ch.name}</span>
                          <span className="text-[#7E9F97] tabular-nums">
                            {ch.materials} lecture sheets
                          </span>
                        </div>
                        <div className="text-[11px] text-[#B6D0C7] mt-1">
                          {ch.topics.join(' · ')}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}

      {tab === 'materials' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {[
            { title: 'Current Electricity Master Sheet', sub: 'Physics · PDF · 42 pages', updated: '2 days ago' },
            { title: 'Organic Conversions Quick Chart', sub: 'Chemistry · PDF · 18 pages', updated: '4 days ago' },
            { title: 'BUET Past 10Y Calculus Solutions', sub: 'Higher Math · PDF · 64 pages', updated: '1 week ago' },
            { title: 'MBBS Human Physiology Flash Notes', sub: 'Biology · PDF · 28 pages', updated: '3 days ago' },
            { title: 'DU-A Written Practice Booklet 05', sub: 'Combined · PDF · 36 pages', updated: 'Yesterday' },
            { title: 'English Preposition Drill Bank', sub: 'English · PDF · 15 pages', updated: '5 days ago' },
          ].map((m) => (
            <Card key={m.title} className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-md bg-[#0A1216] border border-[#218688]/30 flex items-center justify-center shrink-0">
                  <FileText className="h-4 w-4 text-[#7BD7CA]" />
                </div>
                <div>
                  <div className="text-[13px] font-medium text-[#F2F7F9]">{m.title}</div>
                  <div className="text-[11px] text-[#7E9F97] mt-0.5">{m.sub}</div>
                  <div className="text-[11px] text-[#7E9F97] mt-1">Updated {m.updated}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToast('Material opened', m.title)}
                className="text-xs text-[#7BD7CA] hover:underline cursor-pointer shrink-0"
              >
                Open
              </button>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(assignBatch)}
        onClose={() => setAssignBatch(null)}
        title={`Assign Faculty — ${assignBatch?.name}`}
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setAssignBatch(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAssignTeacher}>
              Save Assignment
            </Button>
          </>
        }
      >
        <Select
          label="Lead Instructor"
          value={selectedTeacher}
          onChange={(e) => setSelectedTeacher(e.target.value)}
          options={TEACHERS.map((t) => ({ value: t.name, label: `${t.name} (${t.subject})` }))}
        />
      </Modal>
    </div>
  );
};

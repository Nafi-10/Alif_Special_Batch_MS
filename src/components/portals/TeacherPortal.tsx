import React, { useState } from 'react';
import { BookOpen, Calendar, Check, FileText, Play, Save } from 'lucide-react';
import {
  ASSETS,
  BATCHES,
  CLASS_SESSIONS,
  EXAMS,
  NOTICES,
  QUESTION_BANK,
  STUDENTS,
} from '@/src/data/mockData';
import {
  Avatar,
  Button,
  Card,
  PageHeader,
  StatCard,
  StatusLabel,
} from '@/src/components/ui/Primitives';
import { WrittenEvaluator } from '@/src/components/exams/WrittenEvaluator';

export const TeacherPortal: React.FC<{
  route: string;
  onNavigate: (route: string) => void;
  onToast: (title: string, desc?: string) => void;
}> = ({ route, onNavigate, onToast }) => {
  const [attMarks, setAttMarks] = useState<Record<string, 'P' | 'A' | 'L'>>(() =>
    Object.fromEntries(STUDENTS.slice(0, 8).map((s) => [s.id, 'P']))
  );

  const myBatches = BATCHES.filter((b) => b.teacher.includes('Farhana') || b.branch === 'Dhaka Branch').slice(0, 4);

  if (route === 't-evaluations') {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Written Script Evaluation"
          description="Grade assigned answer scripts side-by-side with question rubrics and feedback."
        />
        <WrittenEvaluator onToast={onToast} />
      </div>
    );
  }

  if (route === 't-attendance') {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Attendance Marking"
          description="BUET Prime A1 · Current Electricity · 26 Dec 2026"
          actions={
            <Button
              variant="primary"
              leftIcon={<Save className="h-4 w-4" />}
              onClick={() => onToast('Attendance submitted', 'Batch attendance synced for guardian alerts.')}
            >
              Submit Roll Call
            </Button>
          }
        />
        <Card padding="none" className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="bg-[#0A1216] border-b border-[#218688]/25 text-[11px] text-[#B6D0C7]">
              <tr>
                <th className="px-5 py-2.5">Roll</th>
                <th className="px-5 py-2.5">Student</th>
                <th className="px-5 py-2.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#218688]/18">
              {STUDENTS.slice(0, 8).map((s) => (
                <tr key={s.id}>
                  <td className="px-5 py-3 font-mono text-xs tabular-nums text-[#B6D0C7]">{s.roll}</td>
                  <td className="px-5 py-3 font-medium text-[#F2F7F9]">{s.name}</td>
                  <td className="px-5 py-3 text-right">
                    <div className="inline-flex gap-1">
                      {(['P', 'L', 'A'] as const).map((k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setAttMarks((p) => ({ ...p, [s.id]: k }))}
                          className={`h-7 px-3 rounded text-xs font-medium border cursor-pointer ${
                            attMarks[s.id] === k
                              ? k === 'P'
                                ? 'bg-[#35B88A]/20 border-[#35B88A] text-[#35B88A]'
                                : k === 'L'
                                ? 'bg-[#E7AD52]/20 border-[#E7AD52] text-[#E7AD52]'
                                : 'bg-[#E36D73]/20 border-[#E36D73] text-[#E36D73]'
                              : 'border-[#218688]/25 text-[#7E9F97]'
                          }`}
                        >
                          {k === 'P' ? 'Present' : k === 'L' ? 'Late' : 'Absent'}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    );
  }

  if (route === 't-batches') {
    return (
      <div className="space-y-6">
        <PageHeader title="My Assigned Batches" description="Quick access to attendance, sheets, and student rosters." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myBatches.map((b) => (
            <Card key={b.id} className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-mono text-[11px] text-[#7BD7CA]">{b.code}</span>
                  <h3 className="text-[15px] font-semibold text-[#F2F7F9]">{b.name}</h3>
                  <div className="text-xs text-[#7E9F97]">{b.schedule} · {b.room}</div>
                </div>
                <StatusLabel label={b.mode} tone="info" />
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#218688]/20 text-xs">
                <span className="tabular-nums text-[#B6D0C7]">{b.students} students</span>
                <div className="flex gap-2">
                  <Button size="sm" variant="secondary" onClick={() => onNavigate('t-attendance')}>
                    Attendance
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => onNavigate('t-students')}>
                    Roster
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 't-students' || route === 't-performance') {
    return (
      <div className="space-y-6">
        <PageHeader
          title={route === 't-performance' ? 'Student Performance' : 'My Students'}
          description="Monitor attendance, model test scores, and merit movement across your assigned cohorts."
        />
        <Card padding="none" className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead className="bg-[#0A1216] border-b border-[#218688]/25 text-[11px] text-[#B6D0C7]">
              <tr>
                <th className="px-5 py-2.5">Student</th>
                <th className="px-5 py-2.5">Batch</th>
                <th className="px-5 py-2.5 text-right">Attendance</th>
                <th className="px-5 py-2.5 text-right">Avg Score</th>
                <th className="px-5 py-2.5 text-right">Rank</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#218688]/18">
              {STUDENTS.slice(0, 8).map((s) => (
                <tr key={s.id}>
                  <td className="px-5 py-3">
                    <div className="font-medium text-[#F2F7F9]">{s.name}</div>
                    <div className="text-[11px] font-mono text-[#7E9F97] tabular-nums">{s.roll}</div>
                  </td>
                  <td className="px-5 py-3 text-xs text-[#B6D0C7]">{s.batch}</td>
                  <td className="px-5 py-3 text-right tabular-nums text-xs">{s.attendanceRate}%</td>
                  <td className="px-5 py-3 text-right font-mono tabular-nums text-[#7BD7CA]">
                    {s.avgExamScore}%
                  </td>
                  <td className="px-5 py-3 text-right font-mono tabular-nums text-xs">#{s.meritRank}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    );
  }

  if (route === 't-timetable') {
    return (
      <div className="space-y-6">
        <PageHeader title="Class Timetable" description="Your upcoming physical, online, and hybrid sessions." />
        <div className="space-y-3">
          {CLASS_SESSIONS.map((s) => (
            <Card key={s.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-mono text-[#7BD7CA] tabular-nums">
                  {s.day} · {s.time} – {s.endTime}
                </div>
                <div className="text-[14px] font-semibold text-[#F2F7F9] mt-0.5">{s.topic}</div>
                <div className="text-xs text-[#7E9F97]">
                  {s.batch} · {s.roomOrLink}
                </div>
              </div>
              <Button
                size="sm"
                variant="outline"
                leftIcon={<Play className="h-3.5 w-3.5" />}
                onClick={() => onToast('Class session ready', `Launched ${s.batch} classroom desk.`)}
              >
                Start Class
              </Button>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 't-qbank') {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Physics & Science Question Bank"
          description="Curated MCQ and written prompts tagged by university admission unit."
          actions={
            <Button variant="primary" onClick={() => onToast('Editor opened', 'New MCQ question form ready.')}>
              Add Question
            </Button>
          }
        />
        <div className="space-y-3">
          {QUESTION_BANK.slice(0, 6).map((q) => (
            <Card key={q.id} className="space-y-1.5">
              <div className="text-xs text-[#7BD7CA] font-mono">
                {q.code} · {q.subject} · {q.unitTag} · {q.difficulty}
              </div>
              <div className="text-[13px] text-[#F2F7F9]">{q.prompt}</div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 't-materials' || route === 't-assignments') {
    return (
      <div className="space-y-6">
        <PageHeader
          title={route === 't-assignments' ? 'Assignments' : 'Course Materials'}
          description="Upload lecture sheets, worked solutions, and weekly problem sets."
          actions={
            <Button variant="primary" onClick={() => onToast('Upload opened', 'Select PDF or slides to publish.')}>
              Upload New
            </Button>
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Lecture 08: Wheatstone Bridge & Kirchhoff Loops.pdf',
            'Practice Set 05: Rotational Mechanics (DU Written).pdf',
            'Solved Archive: BUET Physics 2018–2025.pdf',
            'Concept Check: Semiconductors & Logic Gates.pdf',
          ].map((item) => (
            <Card key={item} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5 text-[13px] text-[#F2F7F9]">
                <FileText className="h-4 w-4 text-[#7BD7CA] shrink-0" />
                {item}
              </span>
              <span className="text-xs text-[#7E9F97] shrink-0">Published</span>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 't-monitoring') {
    return (
      <div className="space-y-6">
        <PageHeader title="Examination Monitoring" description="Live attendance and submission counts for active exams." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EXAMS.slice(0, 4).map((ex) => (
            <Card key={ex.id} className="space-y-2">
              <div className="flex justify-between">
                <span className="font-mono text-xs text-[#7BD7CA]">{ex.code}</span>
                <StatusLabel label={ex.status} tone={ex.status === 'Live' ? 'accent' : 'info'} />
              </div>
              <h3 className="text-[14px] font-semibold text-[#F2F7F9]">{ex.title}</h3>
              <div className="text-xs text-[#B6D0C7] tabular-nums">
                {ex.appeared} / {ex.registered} appeared · {ex.type}
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 't-notices') {
    return (
      <div className="space-y-6">
        <PageHeader title="Academic Notices" description="Broadcasts from central administration and exam control." />
        <div className="space-y-3">
          {NOTICES.map((n) => (
            <Card key={n.id} className="space-y-1.5">
              <div className="text-[14px] font-semibold text-[#F2F7F9]">{n.title}</div>
              <div className="text-xs text-[#7E9F97]">{n.date} · {n.branch}</div>
              <p className="text-xs text-[#B6D0C7]">{n.body}</p>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 't-profile') {
    return (
      <div className="space-y-6">
        <PageHeader title="Profile & Schedule" />
        <Card className="flex flex-col sm:flex-row items-start sm:items-center gap-5 max-w-2xl">
          <Avatar name="Dr. Farhana Yasmin" src={ASSETS.avatarTeacher} size="xl" />
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[#F2F7F9]">Dr. Farhana Yasmin</h2>
            <div className="text-xs text-[#7BD7CA]">Senior Faculty & Academic Lead · Physics</div>
            <div className="text-xs text-[#B6D0C7]">PhD in Physics, University of Dhaka</div>
            <div className="text-xs text-[#7E9F97] tabular-nums">+880 1711-880011 · farhana.yasmin@shikhon.edu.bd</div>
          </div>
        </Card>
      </div>
    );
  }

  /* Teacher Dashboard */
  return (
    <div className="space-y-6">
      <PageHeader
        title="Welcome, Dr. Farhana Yasmin"
        description="Saturday, 26 December 2026 · Dhaka Branch & Online Wing"
        actions={
          <Button variant="primary" onClick={() => onNavigate('t-evaluations')}>
            Grade Pending Scripts (3)
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
        <StatCard label="Assigned Batches" value="5" hint="18 hrs / week" />
        <StatCard label="Today's Classes" value="2" hint="Next at 07:30 PM" />
        <StatCard label="Total Students" value="312" />
        <StatCard label="Upcoming Exams" value="3" hint="1 live now" />
        <StatCard label="Pending Evaluations" value="3" deltaTone="negative" hint="DU-A Written 05" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <Card className="xl:col-span-7" padding="none">
          <div className="px-5 py-4 border-b border-[#218688]/25 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#F2F7F9]">Today's Teaching Schedule</h2>
            <Calendar className="h-4 w-4 text-[#7BD7CA]" />
          </div>
          <div className="divide-y divide-[#218688]/18">
            {CLASS_SESSIONS.filter((c) => c.teacher.includes('Farhana') || c.status === 'Live Now').map((s) => (
              <div key={s.id} className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-mono text-[#7BD7CA] tabular-nums">
                    {s.time} – {s.endTime} · {s.mode}
                  </div>
                  <div className="text-[14px] font-medium text-[#F2F7F9] mt-0.5">{s.topic}</div>
                  <div className="text-xs text-[#7E9F97]">{s.batch} · {s.roomOrLink}</div>
                </div>
                <Button size="sm" variant="secondary" onClick={() => onNavigate('t-attendance')}>
                  Take Attendance
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="xl:col-span-5" padding="none">
          <div className="px-5 py-4 border-b border-[#218688]/25 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#F2F7F9]">Quick Actions</h2>
            <BookOpen className="h-4 w-4 text-[#7BD7CA]" />
          </div>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Button variant="secondary" className="justify-start" leftIcon={<Check className="h-4 w-4" />} onClick={() => onNavigate('t-attendance')}>
              Mark Attendance
            </Button>
            <Button variant="secondary" className="justify-start" onClick={() => onNavigate('t-evaluations')}>
              Evaluate Written
            </Button>
            <Button variant="secondary" className="justify-start" onClick={() => onNavigate('t-qbank')}>
              Question Bank
            </Button>
            <Button variant="secondary" className="justify-start" onClick={() => onNavigate('t-materials')}>
              Upload Sheet
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

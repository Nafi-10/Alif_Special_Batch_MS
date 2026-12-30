import React, { useMemo, useState } from 'react';
import { CalendarClock, MapPin, Video } from 'lucide-react';
import { CLASS_SESSIONS } from '@/src/data/mockData';
import { ClassSession } from '@/src/types/erp';
import {
  Button,
  Card,
  Input,
  Modal,
  PageHeader,
  Select,
  StatusLabel,
  Tabs,
} from '@/src/components/ui/Primitives';

export const ClassesView: React.FC<{ onToast: (title: string, desc?: string) => void }> = ({
  onToast,
}) => {
  const [sessions, setSessions] = useState<ClassSession[]>(CLASS_SESSIONS);
  const [viewMode, setViewMode] = useState('daily');
  const [modeFilter, setModeFilter] = useState('all');
  const [rescheduleItem, setRescheduleItem] = useState<ClassSession | null>(null);
  const [newTime, setNewTime] = useState('05:00 PM');
  const [newRoom, setNewRoom] = useState('');

  const filtered = useMemo(
    () => (modeFilter === 'all' ? sessions : sessions.filter((s) => s.mode === modeFilter)),
    [sessions, modeFilter]
  );

  const handleReschedule = () => {
    if (!rescheduleItem) return;
    setSessions((prev) =>
      prev.map((s) =>
        s.id === rescheduleItem.id
          ? {
              ...s,
              time: newTime,
              roomOrLink: newRoom || s.roomOrLink,
              status: 'Rescheduled',
            }
          : s
      )
    );
    onToast('Class rescheduled', `${rescheduleItem.topic} moved to ${newTime}.`);
    setRescheduleItem(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Class Management & Timetable"
        description="Coordinate physical classrooms, online livestreams, hybrid rooms, and schedule adjustments."
        actions={
          <Tabs
            variant="segmented"
            activeId={viewMode}
            onChange={setViewMode}
            items={[
              { id: 'daily', label: 'Daily Routine' },
              { id: 'weekly', label: 'Weekly Grid' },
            ]}
          />
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs
          activeId={modeFilter}
          onChange={setModeFilter}
          items={[
            { id: 'all', label: 'All Modes', count: sessions.length },
            { id: 'Physical', label: 'Physical', count: sessions.filter((s) => s.mode === 'Physical').length },
            { id: 'Hybrid', label: 'Hybrid', count: sessions.filter((s) => s.mode === 'Hybrid').length },
            { id: 'Online', label: 'Online', count: sessions.filter((s) => s.mode === 'Online').length },
          ]}
        />
      </div>

      {viewMode === 'daily' ? (
        <div className="space-y-3">
          {filtered.map((s) => (
            <Card
              key={s.id}
              className="flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#218688]/65 transition-surface"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-24 shrink-0">
                  <div className="font-mono text-sm font-semibold text-[#7BD7CA] tabular-nums">
                    {s.time}
                  </div>
                  <div className="text-[11px] text-[#7E9F97] tabular-nums">
                    to {s.endTime}
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-[#3BDFDE]">{s.subject}</span>
                    <span className="text-[#218688]">·</span>
                    <span className="text-xs text-[#7E9F97]">{s.batch}</span>
                  </div>
                  <h3 className="text-[14px] font-semibold text-[#F2F7F9] mt-0.5 truncate">
                    {s.topic}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-[#B6D0C7]">
                    <span>{s.teacher}</span>
                    <span className="inline-flex items-center gap-1 text-[#7E9F97]">
                      {s.mode === 'Online' ? (
                        <Video className="h-3 w-3 text-[#63A9E8]" />
                      ) : (
                        <MapPin className="h-3 w-3 text-[#7BD7CA]" />
                      )}
                      {s.roomOrLink} · {s.branch}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <StatusLabel
                  label={s.status}
                  tone={
                    s.status === 'Live Now'
                      ? 'accent'
                      : s.status === 'Completed'
                      ? 'success'
                      : s.status === 'Rescheduled'
                      ? 'warning'
                      : 'info'
                  }
                />
                <Button
                  size="sm"
                  variant="secondary"
                  leftIcon={<CalendarClock className="h-3.5 w-3.5" />}
                  onClick={() => {
                    setRescheduleItem(s);
                    setNewTime(s.time);
                    setNewRoom(s.roomOrLink);
                  }}
                >
                  Reschedule
                </Button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card padding="none" className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#0A1216] border-b border-[#218688]/25 text-[#B6D0C7]">
                <th className="p-3 w-28 font-medium">Slot</th>
                {['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'].map((d) => (
                  <th key={d} className="p-3 font-medium">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#218688]/20">
              {['08:30 AM', '11:00 AM', '03:30 PM', '07:30 PM'].map((slot) => (
                <tr key={slot}>
                  <td className="p-3 font-mono text-[#7BD7CA] tabular-nums align-top">{slot}</td>
                  {['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'].map((day) => {
                    const match = sessions.find(
                      (s) =>
                        s.time === slot &&
                        (s.day === day || (day === 'Mon' && s.batch.includes('DMC')) || (day === 'Tue' && s.batch.includes('BUET')))
                    );
                    return (
                      <td key={day} className="p-2 align-top border-l border-[#218688]/15">
                        {match ? (
                          <div className="p-2.5 rounded-md bg-[#0A1216] border border-[#218688]/30 space-y-1">
                            <div className="font-medium text-[#F2F7F9]">{match.subject}</div>
                            <div className="text-[11px] text-[#7BD7CA]">{match.batch}</div>
                            <div className="text-[10px] text-[#7E9F97]">{match.mode}</div>
                          </div>
                        ) : (
                          <div className="h-14" />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      <Modal
        open={Boolean(rescheduleItem)}
        onClose={() => setRescheduleItem(null)}
        title="Reschedule Class Session"
        description={rescheduleItem?.topic}
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setRescheduleItem(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleReschedule}>
              Confirm Reschedule
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Select
            label="New Start Time"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
            options={[
              { value: '08:30 AM', label: '08:30 AM' },
              { value: '10:30 AM', label: '10:30 AM' },
              { value: '02:30 PM', label: '02:30 PM' },
              { value: '04:30 PM', label: '04:30 PM' },
              { value: '07:00 PM', label: '07:00 PM' },
            ]}
          />
          <Input
            label="Room / Stream Link"
            value={newRoom}
            onChange={(e) => setNewRoom(e.target.value)}
          />
        </div>
      </Modal>
    </div>
  );
};

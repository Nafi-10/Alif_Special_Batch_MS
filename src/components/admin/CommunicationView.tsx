import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { NOTICES } from '@/src/data/mockData';
import { NoticeRecord } from '@/src/types/erp';
import {
  Button,
  Card,
  Input,
  PageHeader,
  Select,
  StatusLabel,
  Tabs,
} from '@/src/components/ui/Primitives';

export const CommunicationView: React.FC<{ onToast: (title: string, desc?: string) => void }> = ({
  onToast,
}) => {
  const [tab, setTab] = useState('compose');
  const [notices, setNotices] = useState<NoticeRecord[]>(NOTICES);
  const [title, setTitle] = useState('');
  const [channel, setChannel] = useState<NoticeRecord['channel']>('SMS');
  const [audience, setAudience] = useState('Students with Dues');
  const [body, setBody] = useState(
    'Dear Guardian, gentle reminder that Installment 2 tuition fee is due on 30 Dec 2026. Pay via bKash/Nagad or branch desk. — Shikhon ERP'
  );

  const smsSegments = Math.max(1, Math.ceil(body.length / 160));

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const rec: NoticeRecord = {
      id: `nt-${Date.now()}`,
      title: title || `${channel} Broadcast — ${audience}`,
      channel,
      audience,
      branch: 'All Branches',
      date: '2026-12-26',
      sentCount: audience.includes('Due') ? 184 : 2480,
      readRate: 0,
      status: 'Sent',
      body,
    };
    setNotices((prev) => [rec, ...prev]);
    setTitle('');
    setTab('history');
    onToast('Broadcast dispatched', `${rec.sentCount} recipients queued via ${channel}.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Communication & Notice Center"
        description="Publish notices and send targeted SMS, email, and in-app updates to students and guardians."
      />

      <Tabs
        activeId={tab}
        onChange={setTab}
        items={[
          { id: 'compose', label: 'Compose Broadcast' },
          { id: 'history', label: 'Sent History & Notices', count: notices.length },
        ]}
      />

      {tab === 'compose' ? (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <Card className="xl:col-span-8">
            <form onSubmit={handleSend} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                  label="Channel"
                  value={channel}
                  onChange={(e) => setChannel(e.target.value as NoticeRecord['channel'])}
                  options={[
                    { value: 'SMS', label: 'SMS Gateway (BD Masking)' },
                    { value: 'In-App', label: 'In-App Notification' },
                    { value: 'Email', label: 'Email Broadcast' },
                    { value: 'All', label: 'All Channels (Multi)' },
                  ]}
                />
                <Select
                  label="Recipient Audience"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  options={[
                    { value: 'Students with Dues', label: 'Students with Dues (184)' },
                    { value: 'Engineering Batches', label: 'Engineering Batches (740)' },
                    { value: 'Medical Admission', label: 'Medical Admission (690)' },
                    { value: 'All Active Students', label: 'All Active Students (2,480)' },
                  ]}
                />
              </div>

              <Input
                label="Notice Title / Subject"
                placeholder="e.g. Exam hall update for Friday model test"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <label className="font-medium text-[#B6D0C7]">Message Content</label>
                  <span className="text-[#7E9F97] tabular-nums">
                    {body.length} chars · {smsSegments} SMS segment{smsSegments > 1 ? 's' : ''}
                  </span>
                </div>
                <textarea
                  rows={5}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full p-3 rounded-md text-[13px] bg-[#0A1216] text-[#F2F7F9] border border-[#218688]/35 focus:border-[#7BD7CA] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      setBody(
                        'প্রিয় অভিভাবক, আগামীকাল সকাল ৯:০০টায় সাপ্তাহিক মডেল টেস্ট অনুষ্ঠিত হবে। অনুগ্রহ করে ২০ মিনিট পূর্বে উপস্থিত থাকার জন্য অনুরোধ করা হলো। — শিক্ষণ'
                      )
                    }
                  >
                    Bangla Exam Template
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      setBody(
                        'Dear Guardian, gentle reminder that Installment 2 tuition fee is due on 30 Dec 2026. Pay via bKash/Nagad or branch desk. — Shikhon ERP'
                      )
                    }
                  >
                    Due Reminder Template
                  </Button>
                </div>
                <Button type="submit" variant="primary" leftIcon={<Send className="h-4 w-4" />}>
                  Send Broadcast
                </Button>
              </div>
            </form>
          </Card>

          <Card className="xl:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-[#F2F7F9]">Message Preview</h3>
            <div className="p-4 rounded-lg bg-[#0A1216] border border-[#218688]/30 space-y-2">
              <div className="text-[11px] font-medium text-[#7BD7CA]">
                {channel} · To: {audience}
              </div>
              <div className="text-[13px] font-semibold text-[#F2F7F9]">
                {title || 'Shikhon ERP Announcement'}
              </div>
              <p className="text-xs text-[#B6D0C7] leading-relaxed whitespace-pre-wrap">{body}</p>
            </div>
            <div className="text-[11px] text-[#7E9F97] space-y-1 tabular-nums">
              <div>Sender ID: SHIKHON</div>
              <div>Est. SMS count: {audience.includes('Due') ? 184 * smsSegments : 2480 * smsSegments}</div>
            </div>
          </Card>
        </div>
      ) : (
        <div className="space-y-3">
          {notices.map((n) => (
            <Card key={n.id} className="space-y-2">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-[14px] font-semibold text-[#F2F7F9]">{n.title}</h3>
                  <div className="text-[11px] text-[#7E9F97] mt-0.5 tabular-nums">
                    {n.channel} · {n.audience} · {n.branch} · {n.date}
                  </div>
                </div>
                <StatusLabel
                  label={n.status}
                  tone={n.status === 'Sent' ? 'success' : n.status === 'Scheduled' ? 'info' : 'neutral'}
                />
              </div>
              <p className="text-xs text-[#B6D0C7] leading-relaxed">{n.body}</p>
              <div className="text-[11px] text-[#7E9F97] pt-1 tabular-nums">
                Delivered: {n.sentCount.toLocaleString()} · Read rate: {n.readRate}%
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

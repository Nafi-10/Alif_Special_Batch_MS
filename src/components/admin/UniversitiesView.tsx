import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Search, XCircle } from 'lucide-react';
import { UNIVERSITIES } from '@/src/data/mockData';
import {
  Button,
  Card,
  Input,
  PageHeader,
  SearchInput,
  StatusLabel,
} from '@/src/components/ui/Primitives';

export const UniversitiesView: React.FC<{ onToast: (title: string, desc?: string) => void }> = ({
  onToast,
}) => {
  const [query, setQuery] = useState('');
  const [ssc, setSsc] = useState('5.00');
  const [hsc, setHsc] = useState('5.00');

  const sscNum = parseFloat(ssc) || 0;
  const hscNum = parseFloat(hsc) || 0;
  const totalGpa = sscNum + hscNum;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return UNIVERSITIES;
    return UNIVERSITIES.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.code.toLowerCase().includes(q) ||
        u.units.some((unit) => unit.unit.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="University & Eligibility Hub"
        description="Bangladeshi public university admission circulars, unit patterns, GPA requirements, and deadlines."
      />

      {/* Interactive Eligibility Checker bar */}
      <Card className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-5">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search DU, BUET, MBBS, CKRUET, GST..."
          />
        </div>
        <div className="md:col-span-2">
          <Input
            label="Check SSC GPA"
            value={ssc}
            onChange={(e) => setSsc(e.target.value)}
            className="font-mono tabular-nums"
          />
        </div>
        <div className="md:col-span-2">
          <Input
            label="Check HSC GPA"
            value={hsc}
            onChange={(e) => setHsc(e.target.value)}
            className="font-mono tabular-nums"
          />
        </div>
        <div className="md:col-span-3 flex items-center justify-between px-3.5 h-9 rounded-md bg-[#0A1216] border border-[#218688]/30 text-xs">
          <span className="text-[#7E9F97]">Combined GPA</span>
          <span className="font-mono font-semibold text-[#7BD7CA] tabular-nums">
            {totalGpa.toFixed(2)} / 10.00
          </span>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((u) => (
          <Card key={u.id} className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[#7BD7CA]">{u.code}</span>
                  <span className="text-[#218688]">·</span>
                  <span className="text-xs text-[#7E9F97]">{u.city}</span>
                </div>
                <h2 className="text-[16px] font-semibold text-[#F2F7F9] mt-0.5">{u.name}</h2>
                <p className="text-xs text-[#B6D0C7] lang-bn">{u.nameBn}</p>
              </div>
              <span className="text-[11px] text-[#7E9F97] tabular-nums whitespace-nowrap">
                Session {u.session}
              </span>
            </div>

            <div className="divide-y divide-[#218688]/20 border border-[#218688]/25 rounded-md overflow-hidden">
              {u.units.map((unit) => {
                const eligible =
                  sscNum >= unit.minSscGpa &&
                  hscNum >= unit.minHscGpa &&
                  totalGpa >= unit.minTotalGpa;
                return (
                  <div key={unit.unit} className="p-4 bg-[#0A1216]/60 space-y-2.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-[13px] font-semibold text-[#F2F7F9]">{unit.unit}</div>
                        <div className="text-[#7E9F97]">{unit.faculty}</div>
                      </div>
                      <StatusLabel
                        label={eligible ? 'Eligible' : 'Below GPA'}
                        tone={eligible ? 'success' : 'error'}
                      />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 text-[11px]">
                      <div>
                        <span className="text-[#7E9F97]">Seats: </span>
                        <span className="text-[#F2F7F9] font-medium tabular-nums">
                          {unit.seats.toLocaleString()}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#7E9F97]">Min GPA: </span>
                        <span className="text-[#F2F7F9] font-mono tabular-nums">
                          {unit.minTotalGpa.toFixed(1)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-[#E7AD52]" />
                        <span className="text-[#E7AD52] tabular-nums">Due {unit.deadline}</span>
                      </div>
                    </div>
                    <div className="text-[11px] text-[#B6D0C7]">{unit.pattern}</div>
                    <div className="text-[11px] text-[#7E9F97]">Req: {unit.subjectsRequired}</div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-[#7E9F97] tabular-nums">
                        Exam date: {unit.examDate}
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          onToast('Circular alert saved', `Deadline alert set for ${u.code} ${unit.unit}.`)
                        }
                      >
                        Set Alert
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-sm text-[#7E9F97]">
          <Search className="h-5 w-5 mx-auto mb-2 opacity-60" />
          No university matches "{query}".
        </div>
      )}

      <div className="flex items-center gap-4 text-[11px] text-[#7E9F97]">
        <span className="inline-flex items-center gap-1">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#35B88A]" /> Meets minimum SSC/HSC GPA
        </span>
        <span className="inline-flex items-center gap-1">
          <XCircle className="h-3.5 w-3.5 text-[#E36D73]" /> Requires higher GPA threshold
        </span>
      </div>
    </div>
  );
};

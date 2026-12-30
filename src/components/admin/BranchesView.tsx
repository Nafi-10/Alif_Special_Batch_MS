import React, { useState } from 'react';
import { MapPin, Phone, Plus, Users } from 'lucide-react';
import { BRANCHES, formatBDT } from '@/src/data/mockData';
import { Branch } from '@/src/types/erp';
import {
  Button,
  Card,
  Drawer,
  Input,
  Modal,
  PageHeader,
  Select,
  StatCard,
  StatusLabel,
} from '@/src/components/ui/Primitives';

export const BranchesView: React.FC<{ onToast: (title: string, desc?: string) => void }> = ({
  onToast,
}) => {
  const [branches, setBranches] = useState<Branch[]>(BRANCHES);
  const [selected, setSelected] = useState<Branch | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newArea, setNewArea] = useState('');
  const [newManager, setNewManager] = useState('');

  const totalStudents = branches.reduce((s, b) => s + b.students, 0);
  const totalRevenue = branches.reduce((s, b) => s + b.monthlyRevenue, 0);
  const totalDue = branches.reduce((s, b) => s + b.outstandingFees, 0);
  const totalRooms = branches.reduce((s, b) => s + b.classrooms, 0);

  const handleAddBranch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const item: Branch = {
      id: `br-${Date.now()}`,
      name: newName,
      nameBn: newName,
      area: newArea || 'Main Road',
      city: newName.replace(' Branch', ''),
      manager: newManager || 'Unassigned',
      phone: '+880 1700-000000',
      address: `${newArea || 'Central Area'}, Bangladesh`,
      students: 0,
      capacity: 300,
      activeBatches: 0,
      teachers: 0,
      classrooms: 4,
      monthlyRevenue: 0,
      monthlyTarget: 250000,
      outstandingFees: 0,
      attendanceRate: 0,
      status: 'Expanding',
    };
    setBranches((prev) => [...prev, item]);
    setCreateOpen(false);
    setNewName('');
    setNewArea('');
    setNewManager('');
    onToast('Branch created', `${item.name} added to organization directory.`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Branch Management"
        description="Monitor multi-branch capacity, leadership, classrooms, and monthly financial performance."
        actions={
          <Button
            variant="primary"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => setCreateOpen(true)}
          >
            Add Branch
          </Button>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Total Branches" value={String(branches.length)} hint="Single organization" />
        <StatCard label="Total Capacity" value={totalStudents.toLocaleString()} hint="3,080 max seats" />
        <StatCard label="Combined Revenue" value={formatBDT(totalRevenue)} deltaTone="positive" delta="+4.9%" />
        <StatCard label="Classrooms" value={String(totalRooms)} hint={`${formatBDT(totalDue)} dues`} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {branches.map((b) => {
          const util = Math.round((b.students / b.capacity) * 100);
          const revPct = Math.round((b.monthlyRevenue / Math.max(1, b.monthlyTarget)) * 100);
          return (
            <Card key={b.id} className="flex flex-col justify-between hover:border-[#218688]/65 transition-surface">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#F2F7F9]">{b.name}</h3>
                    <p className="text-xs text-[#7E9F97] mt-0.5 flex items-center gap-1">
                      <MapPin className="h-3 w-3 shrink-0" />
                      {b.area}
                    </p>
                  </div>
                  <StatusLabel
                    label={b.status}
                    tone={b.status === 'Active' ? 'success' : 'info'}
                  />
                </div>

                <div className="mt-4 pt-4 border-t border-[#218688]/20 grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
                  <div>
                    <div className="text-[#7E9F97]">Branch Manager</div>
                    <div className="text-[#F2F7F9] font-medium mt-0.5">{b.manager}</div>
                  </div>
                  <div>
                    <div className="text-[#7E9F97]">Students</div>
                    <div className="text-[#F2F7F9] font-medium mt-0.5 tabular-nums">
                      {b.students} / {b.capacity} ({util}%)
                    </div>
                  </div>
                  <div>
                    <div className="text-[#7E9F97]">Monthly Revenue</div>
                    <div className="text-[#7BD7CA] font-medium mt-0.5 tabular-nums">
                      {formatBDT(b.monthlyRevenue)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[#7E9F97]">Outstanding Fees</div>
                    <div className="text-[#E7AD52] font-medium mt-0.5 tabular-nums">
                      {formatBDT(b.outstandingFees)}
                    </div>
                  </div>
                </div>

                {/* Target bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-[11px] text-[#B6D0C7] mb-1">
                    <span>Target achievement</span>
                    <span className="tabular-nums">{revPct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#0A1216] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#7BD7CA]"
                      style={{ width: `${Math.min(100, revPct)}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#218688]/20 flex items-center justify-between text-xs">
                <span className="text-[#7E9F97] tabular-nums">
                  {b.classrooms} rooms · {b.activeBatches} batches · {b.teachers} teachers
                </span>
                <Button size="sm" variant="outline" onClick={() => setSelected(b)}>
                  Details
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Branch Detail Drawer */}
      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name || ''}
        subtitle={selected?.address}
        footer={
          <>
            <Button variant="secondary" onClick={() => setSelected(null)}>
              Close
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                onToast('Manager assignment updated', `${selected?.name} settings saved.`);
                setSelected(null);
              }}
            >
              Save Changes
            </Button>
          </>
        }
      >
        {selected && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-md bg-[#0A1216] border border-[#218688]/25">
                <div className="text-[#7E9F97]">Monthly Revenue</div>
                <div className="text-lg font-semibold text-[#7BD7CA] mt-1 tabular-nums">
                  {formatBDT(selected.monthlyRevenue)}
                </div>
              </div>
              <div className="p-3 rounded-md bg-[#0A1216] border border-[#218688]/25">
                <div className="text-[#7E9F97]">Attendance Rate</div>
                <div className="text-lg font-semibold text-[#F2F7F9] mt-1 tabular-nums">
                  {selected.attendanceRate}%
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[#F2F7F9]">Leadership & Contact</h3>
              <div className="flex items-center gap-3 text-xs text-[#B6D0C7]">
                <Users className="h-4 w-4 text-[#7BD7CA]" />
                <span>Manager: {selected.manager}</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#B6D0C7] tabular-nums">
                <Phone className="h-4 w-4 text-[#7BD7CA]" />
                <span>{selected.phone}</span>
              </div>
              <Select
                label="Assign Branch Manager"
                defaultValue={selected.manager}
                options={[
                  { value: selected.manager, label: selected.manager },
                  { value: 'Rafiqul Islam', label: 'Rafiqul Islam' },
                  { value: 'Mahmudul Hasan', label: 'Mahmudul Hasan' },
                  { value: 'Kamrul Ahsan', label: 'Kamrul Ahsan' },
                ]}
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#F2F7F9] mb-2.5">Classroom Allocation</h3>
              <div className="divide-y divide-[#218688]/20 border border-[#218688]/25 rounded-md overflow-hidden">
                {Array.from({ length: Math.min(5, selected.classrooms) }).map((_, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between px-3.5 py-2.5 bg-[#0A1216]/60 text-xs"
                  >
                    <span className="font-medium text-[#F2F7F9]">
                      {idx === 0 ? 'Auditorium A' : `Room ${200 + idx * 100 + 2}`}
                    </span>
                    <span className="text-[#B6D0C7] tabular-nums">
                      {idx === 0 ? '120 seats' : '65 seats'} · Hybrid ready
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Drawer>

      {/* Add Branch Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Add New Branch"
        description="Register a new coaching center branch under the organization."
        footer={
          <>
            <Button variant="ghost" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddBranch}>
              Create Branch
            </Button>
          </>
        }
      >
        <form onSubmit={handleAddBranch} className="space-y-4">
          <Input
            label="Branch Name"
            placeholder="e.g. Barishal Branch"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
          />
          <Input
            label="Area / Street Address"
            placeholder="e.g. Sadar Road, Barishal"
            value={newArea}
            onChange={(e) => setNewArea(e.target.value)}
          />
          <Input
            label="Branch Manager Name"
            placeholder="e.g. Zahidul Islam"
            value={newManager}
            onChange={(e) => setNewManager(e.target.value)}
          />
        </form>
      </Modal>
    </div>
  );
};

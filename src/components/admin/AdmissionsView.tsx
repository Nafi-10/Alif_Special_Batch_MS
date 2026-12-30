import React, { useMemo, useState } from 'react';
import { Check, Plus, Upload, X } from 'lucide-react';
import { ADMISSIONS, BRANCHES, COURSES, formatBDT } from '@/src/data/mockData';
import { AdmissionApplication } from '@/src/types/erp';
import { DataTable, TableColumn } from '@/src/components/shared/DataTable';
import {
  Button,
  FileUpload,
  Input,
  Modal,
  PageHeader,
  Select,
  StatCard,
  StatusLabel,
  Tabs,
} from '@/src/components/ui/Primitives';

export const AdmissionsView: React.FC<{
  onToast: (title: string, desc?: string) => void;
  newModalOpen: boolean;
  onCloseNewModal: () => void;
  onOpenNewModal: () => void;
}> = ({ onToast, newModalOpen, onCloseNewModal, onOpenNewModal }) => {
  const [rows, setRows] = useState<AdmissionApplication[]>(ADMISSIONS);
  const [stageTab, setStageTab] = useState('all');
  const [importOpen, setImportOpen] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+880 17');
  const [college, setCollege] = useState('');
  const [course, setCourse] = useState(COURSES[0].name);
  const [branch, setBranch] = useState(BRANCHES[0].name);
  const [hsc, setHsc] = useState('5.00');

  const filtered = useMemo(
    () => (stageTab === 'all' ? rows : rows.filter((r) => r.stage.toLowerCase() === stageTab)),
    [rows, stageTab]
  );

  const updateStage = (id: string, stage: AdmissionApplication['stage']) => {
    setRows((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, stage, documentsVerified: stage === 'Approved' || stage === 'Enrolled' ? true : r.documentsVerified }
          : r
      )
    );
    onToast(`Application ${stage}`, `Candidate moved to ${stage} stage.`);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const matchedCourse = COURSES.find((c) => c.name === course);
    const rec: AdmissionApplication = {
      id: `adm-${Date.now()}`,
      applicantName: name,
      phone,
      branchName: branch,
      course,
      hscGpa: Number(hsc) || 5.0,
      sscGpa: 5.0,
      college: college || 'Dhaka College',
      appliedDate: '2026-12-26',
      source: 'Walk-in',
      stage: 'Verification',
      feeQuoted: matchedCourse?.totalFee || 20000,
      documentsVerified: false,
    };
    setRows((prev) => [rec, ...prev]);
    setName('');
    setPhone('+880 17');
    setCollege('');
    onCloseNewModal();
    onToast('Admission created', `${rec.applicantName} added to verification queue.`);
  };

  const columns: TableColumn<AdmissionApplication>[] = [
    {
      key: 'name',
      header: 'Applicant',
      sortValue: (r) => r.applicantName,
      render: (r) => (
        <div>
          <div className="font-medium text-[#F2F7F9]">{r.applicantName}</div>
          <div className="text-[11px] text-[#7E9F97] tabular-nums">{r.phone}</div>
        </div>
      ),
    },
    {
      key: 'course',
      header: 'Program',
      render: (r) => (
        <div>
          <div>{r.course}</div>
          <div className="text-[11px] text-[#7E9F97]">{r.branchName}</div>
        </div>
      ),
    },
    {
      key: 'gpa',
      header: 'HSC / SSC GPA',
      align: 'right',
      sortValue: (r) => r.hscGpa,
      render: (r) => (
        <span className="tabular-nums font-mono text-xs">
          {r.hscGpa.toFixed(2)} / {r.sscGpa.toFixed(2)}
        </span>
      ),
    },
    {
      key: 'college',
      header: 'College',
      render: (r) => <span className="text-[#B6D0C7]">{r.college}</span>,
    },
    {
      key: 'fee',
      header: 'Quoted Fee',
      align: 'right',
      sortValue: (r) => r.feeQuoted,
      render: (r) => <span className="tabular-nums">{formatBDT(r.feeQuoted)}</span>,
    },
    {
      key: 'stage',
      header: 'Stage',
      render: (r) => (
        <StatusLabel
          label={r.stage}
          tone={
            r.stage === 'Enrolled' || r.stage === 'Approved'
              ? 'success'
              : r.stage === 'Verification'
              ? 'warning'
              : r.stage === 'Rejected'
              ? 'error'
              : 'info'
          }
        />
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (r) => (
        <div className="inline-flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          {r.stage !== 'Approved' && r.stage !== 'Enrolled' && (
            <Button
              size="sm"
              variant="outline"
              leftIcon={<Check className="h-3.5 w-3.5" />}
              onClick={() => updateStage(r.id, 'Approved')}
            >
              Approve
            </Button>
          )}
          {r.stage === 'Approved' && (
            <Button
              size="sm"
              variant="primary"
              onClick={() => updateStage(r.id, 'Enrolled')}
            >
              Enroll
            </Button>
          )}
          {r.stage !== 'Rejected' && r.stage !== 'Enrolled' && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => updateStage(r.id, 'Rejected')}
              aria-label="Reject"
            >
              <X className="h-3.5 w-3.5 text-[#E36D73]" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admission Management"
        description="Manage enquiries, verify HSC/SSC transcripts, approve applications, and bulk import cohorts."
        actions={
          <>
            <Button
              variant="secondary"
              leftIcon={<Upload className="h-4 w-4" />}
              onClick={() => setImportOpen(true)}
            >
              Bulk Import
            </Button>
            <Button
              variant="primary"
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={onOpenNewModal}
            >
              New Admission
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <StatCard label="Total Applications" value={String(rows.length)} delta="This week" />
        <StatCard
          label="Pending Verification"
          value={String(rows.filter((r) => r.stage === 'Verification').length)}
          deltaTone="neutral"
        />
        <StatCard
          label="Approved & Ready"
          value={String(rows.filter((r) => r.stage === 'Approved').length)}
          deltaTone="positive"
        />
        <StatCard
          label="Enrolled"
          value={String(rows.filter((r) => r.stage === 'Enrolled').length)}
          delta="68% conversion"
          deltaTone="positive"
        />
      </div>

      <Tabs
        items={[
          { id: 'all', label: 'All Applications', count: rows.length },
          { id: 'enquiry', label: 'Enquiries', count: rows.filter((r) => r.stage === 'Enquiry').length },
          { id: 'verification', label: 'Verification', count: rows.filter((r) => r.stage === 'Verification').length },
          { id: 'approved', label: 'Approved', count: rows.filter((r) => r.stage === 'Approved').length },
          { id: 'enrolled', label: 'Enrolled', count: rows.filter((r) => r.stage === 'Enrolled').length },
        ]}
        activeId={stageTab}
        onChange={setStageTab}
      />

      <DataTable
        data={filtered}
        columns={columns}
        searchPlaceholder="Search applicant, phone, college..."
        searchFilter={(r, q) =>
          r.applicantName.toLowerCase().includes(q) ||
          r.phone.toLowerCase().includes(q) ||
          r.college.toLowerCase().includes(q)
        }
        selectable
        onExport={(r) => onToast('Admissions exported', `${r.length} rows downloaded as CSV.`)}
        bulkActions={(ids, clear) => (
          <Button
            size="sm"
            variant="primary"
            onClick={() => {
              setRows((prev) =>
                prev.map((row) => (ids.includes(row.id) ? { ...row, stage: 'Approved' } : row))
              );
              clear();
              onToast('Bulk approved', `${ids.length} applications marked approved.`);
            }}
          >
            Approve Selected
          </Button>
        )}
      />

      {/* New Admission Modal */}
      <Modal
        open={newModalOpen}
        onClose={onCloseNewModal}
        title="New Admission Application"
        description="Register a walk-in or verified enquiry into the 2025–26 admission session."
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={onCloseNewModal}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCreate}>
              Submit Application
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            placeholder="e.g. Tahmidul Islam"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Mobile Number (BD)"
            placeholder="+880 17XX-XXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <Input
            label="College Name"
            placeholder="e.g. Notre Dame College"
            value={college}
            onChange={(e) => setCollege(e.target.value)}
          />
          <Input
            label="HSC GPA"
            value={hsc}
            onChange={(e) => setHsc(e.target.value)}
          />
          <Select
            label="Program / Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            options={COURSES.map((c) => ({ value: c.name, label: `${c.name} (${formatBDT(c.totalFee)})` }))}
          />
          <Select
            label="Preferred Branch"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            options={BRANCHES.map((b) => ({ value: b.name, label: b.name }))}
          />
        </form>
      </Modal>

      {/* Bulk Import Modal */}
      <Modal
        open={importOpen}
        onClose={() => setImportOpen(false)}
        title="Bulk Import Students"
        description="Upload a CSV or Excel roster containing student name, mobile, HSC GPA, branch, and course."
        size="md"
        footer={
          <Button variant="secondary" onClick={() => setImportOpen(false)}>
            Close
          </Button>
        }
      >
        <FileUpload
          title="Drop CSV / XLSX file here or click to browse"
          subtitle="Supports up to 2,000 rows · UTF-8 Bangla & English columns"
          accept=".csv,.xlsx"
          onFileSelected={(file) => {
            setImportOpen(false);
            onToast('Roster queued for import', `${file} validated and ready for preview.`);
          }}
        />
      </Modal>
    </div>
  );
};

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BRANCHES,
  EXAMS,
  STUDENTS,
} from '@/src/data/mockData';
import { InvoiceRecord, LangCode, PortalRole, ToastItem } from '@/src/types/erp';
import { startBanglaObserver } from '@/src/i18n/translateEngine';
import { AppShell } from '@/src/components/shared/AppShell';
import { ReceiptModal } from '@/src/components/shared/ReceiptModal';
import { Modal, SearchInput, ToastContainer } from '@/src/components/ui/Primitives';
import { AdminOverview } from '@/src/components/admin/AdminOverview';
import { BranchesView } from '@/src/components/admin/BranchesView';
import { AdmissionsView } from '@/src/components/admin/AdmissionsView';
import { StudentsView } from '@/src/components/admin/StudentsView';
import { UniversitiesView } from '@/src/components/admin/UniversitiesView';
import { AcademicsView } from '@/src/components/admin/AcademicsView';
import { ClassesView } from '@/src/components/admin/ClassesView';
import { AttendanceView } from '@/src/components/admin/AttendanceView';
import { ExamsView } from '@/src/components/admin/ExamsView';
import { FinanceView } from '@/src/components/admin/FinanceView';
import { TeachersView } from '@/src/components/admin/TeachersView';
import { CommunicationView } from '@/src/components/admin/CommunicationView';
import { ReportsView } from '@/src/components/admin/ReportsView';
import { SettingsView } from '@/src/components/admin/SettingsView';
import { DesignSystemView } from '@/src/components/design-system/DesignSystemView';
import { OnlineMcqRunner } from '@/src/components/exams/OnlineMcqRunner';
import { TeacherPortal } from '@/src/components/portals/TeacherPortal';
import { StudentPortal } from '@/src/components/portals/StudentPortal';
import { GuardianPortal } from '@/src/components/portals/GuardianPortal';

const DEFAULT_ROUTE: Record<PortalRole, string> = {
  admin: 'overview',
  teacher: 't-dashboard',
  student: 's-dashboard',
  guardian: 'g-dashboard',
};

export default function App() {
  const [portal, setPortal] = useState<PortalRole>('admin');
  const [route, setRoute] = useState<string>('overview');
  const [selectedBranch, setSelectedBranch] = useState<string>('all');
  const [session, setSession] = useState<string>('2025-26');
  const [lang, setLang] = useState<LangCode>('en');

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [helpOpen, setHelpOpen] = useState(false);
  const [newAdmissionOpen, setNewAdmissionOpen] = useState(false);
  const [receiptInvoice, setReceiptInvoice] = useState<InvoiceRecord | null>(null);
  const [mcqExamTitle, setMcqExamTitle] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback((title: string, description?: string, tone: ToastItem['tone'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, title, description, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const handlePortalChange = (next: PortalRole) => {
    setPortal(next);
    setRoute(DEFAULT_ROUTE[next]);
    pushToast(`Switched to ${next.charAt(0).toUpperCase() + next.slice(1)} Portal`);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'bn'
        ? 'শিক্ষণ ইআরপি — বিশ্ববিদ্যালয় ভর্তি কোচিং প্ল্যাটফর্ম'
        : 'Shikhon ERP — University Admission Coaching Platform';
    if (lang === 'bn') {
      const stop = startBanglaObserver();
      return stop;
    }
  }, [lang]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matchedStudents = STUDENTS.filter(
      (s) => !q || s.name.toLowerCase().includes(q) || s.roll.toLowerCase().includes(q)
    ).slice(0, 4);
    const matchedBranches = BRANCHES.filter(
      (b) => !q || b.name.toLowerCase().includes(q) || b.area.toLowerCase().includes(q)
    ).slice(0, 3);
    const matchedExams = EXAMS.filter(
      (ex) => !q || ex.title.toLowerCase().includes(q) || ex.code.toLowerCase().includes(q)
    ).slice(0, 3);
    return { matchedStudents, matchedBranches, matchedExams };
  }, [searchQuery]);

  if (mcqExamTitle) {
    return (
      <OnlineMcqRunner
        title={mcqExamTitle}
        onExit={() => {
          setMcqExamTitle(null);
          pushToast('Returned from exam', 'Online MCQ workspace closed.', 'info');
        }}
      />
    );
  }

  const handleQuickAction = () => {
    setPortal('admin');
    setRoute('admissions');
    setNewAdmissionOpen(true);
  };

  const renderContent = () => {
    if (portal === 'teacher') {
      return (
        <TeacherPortal
          route={route}
          onNavigate={setRoute}
          onToast={(t, d) => pushToast(t, d)}
        />
      );
    }

    if (portal === 'student') {
      return (
        <StudentPortal
          route={route}
          onNavigate={setRoute}
          onLaunchMcq={(title) => setMcqExamTitle(title || 'Engineering Weekly Model Test 08')}
          onOpenReceipt={(inv) => setReceiptInvoice(inv)}
          onToast={(t, d) => pushToast(t, d)}
        />
      );
    }

    if (portal === 'guardian') {
      return (
        <GuardianPortal
          route={route}
          onOpenReceipt={(inv) => setReceiptInvoice(inv)}
          onToast={(t, d) => pushToast(t, d)}
        />
      );
    }

    switch (route) {
      case 'branches':
        return <BranchesView onToast={(t, d) => pushToast(t, d)} />;
      case 'admissions':
        return (
          <AdmissionsView
            onToast={(t, d) => pushToast(t, d)}
            newModalOpen={newAdmissionOpen}
            onOpenNewModal={() => setNewAdmissionOpen(true)}
            onCloseNewModal={() => setNewAdmissionOpen(false)}
          />
        );
      case 'students':
        return (
          <StudentsView
            selectedBranch={selectedBranch}
            onToast={(t, d) => pushToast(t, d)}
            onNewAdmission={handleQuickAction}
          />
        );
      case 'universities':
        return <UniversitiesView onToast={(t, d) => pushToast(t, d)} />;
      case 'academics':
        return <AcademicsView onToast={(t, d) => pushToast(t, d)} />;
      case 'classes':
        return <ClassesView onToast={(t, d) => pushToast(t, d)} />;
      case 'attendance':
        return <AttendanceView onToast={(t, d) => pushToast(t, d)} />;
      case 'exams':
        return (
          <ExamsView
            onLaunchMcq={(title) => setMcqExamTitle(title || 'Engineering Weekly Model Test 08')}
            onToast={(t, d) => pushToast(t, d)}
          />
        );
      case 'finance':
        return (
          <FinanceView
            onOpenReceipt={(inv) => setReceiptInvoice(inv)}
            onToast={(t, d) => pushToast(t, d)}
          />
        );
      case 'teachers':
        return <TeachersView onToast={(t, d) => pushToast(t, d)} />;
      case 'communication':
        return <CommunicationView onToast={(t, d) => pushToast(t, d)} />;
      case 'reports':
        return <ReportsView onToast={(t, d) => pushToast(t, d)} />;
      case 'settings':
        return <SettingsView onToast={(t, d) => pushToast(t, d)} />;
      case 'design-system':
        return <DesignSystemView onToast={(t, d) => pushToast(t, d)} />;
      case 'overview':
      default:
        return (
          <AdminOverview
            selectedBranch={selectedBranch}
            lang={lang}
            onNavigate={setRoute}
            onNewAdmission={handleQuickAction}
          />
        );
    }
  };

  return (
    <div key={lang}>
      <AppShell
        portal={portal}
        onPortalChange={handlePortalChange}
        activeRoute={route}
        onNavigate={setRoute}
        selectedBranch={selectedBranch}
        onBranchChange={setSelectedBranch}
        session={session}
        onSessionChange={(s) => {
          setSession(s);
          pushToast('Academic session updated', `Viewing session ${s}.`, 'info');
        }}
        lang={lang}
        onLangChange={(next) => {
          setLang(next);
          pushToast(
            next === 'bn' ? 'বাংলা ইন্টারফেস সক্রিয়' : 'English interface active',
            undefined,
            'info'
          );
        }}
        onOpenSearch={() => setSearchOpen(true)}
        onQuickAction={handleQuickAction}
        onOpenHelp={() => setHelpOpen(true)}
      >
        {renderContent()}
      </AppShell>

      {/* Global Search Command Modal */}
      <Modal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="Global Search"
        description="Jump quickly to students, branches, or examinations (⌘K / Ctrl+K)."
        size="md"
      >
        <div className="space-y-4">
          <SearchInput
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Type student name, roll, branch, or exam code..."
          />
          <div className="space-y-4 text-xs">
            <div>
              <div className="text-[11px] text-[#7E9F97] mb-1.5 font-medium">Students</div>
              <div className="space-y-1">
                {searchResults.matchedStudents.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setPortal('admin');
                      setRoute('students');
                      setSearchOpen(false);
                    }}
                    className="w-full flex justify-between items-center px-3 py-2 rounded-md bg-[#0A1216] hover:bg-[#103236] border border-[#218688]/20 cursor-pointer text-left"
                  >
                    <span className="font-medium text-[#F2F7F9]">{s.name}</span>
                    <span className="font-mono text-[#7BD7CA] tabular-nums">{s.roll}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-[#7E9F97] mb-1.5 font-medium">Branches</div>
              <div className="space-y-1">
                {searchResults.matchedBranches.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      setPortal('admin');
                      setSelectedBranch(b.id);
                      setRoute('branches');
                      setSearchOpen(false);
                    }}
                    className="w-full flex justify-between items-center px-3 py-2 rounded-md bg-[#0A1216] hover:bg-[#103236] border border-[#218688]/20 cursor-pointer text-left"
                  >
                    <span className="font-medium text-[#F2F7F9]">{b.name}</span>
                    <span className="text-[#7E9F97]">{b.area}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] text-[#7E9F97] mb-1.5 font-medium">Examinations</div>
              <div className="space-y-1">
                {searchResults.matchedExams.map((ex) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => {
                      setPortal('admin');
                      setRoute('exams');
                      setSearchOpen(false);
                    }}
                    className="w-full flex justify-between items-center px-3 py-2 rounded-md bg-[#0A1216] hover:bg-[#103236] border border-[#218688]/20 cursor-pointer text-left"
                  >
                    <span className="font-medium text-[#F2F7F9]">{ex.title}</span>
                    <span className="text-[#7BD7CA]">{ex.type}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {/* Help Center Modal */}
      <Modal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        title="Shikhon ERP Guide"
        description="Quick orientation to all four portals and examination suites."
        size="sm"
      >
        <div className="space-y-3 text-xs text-[#B6D0C7] leading-relaxed">
          <p>
            Use the <strong className="text-[#F2F7F9]">Active Portal</strong> switcher in the left sidebar to explore the Admin, Teacher, Student, and Guardian experiences.
          </p>
          <p>
            Press <strong className="text-[#7BD7CA] font-mono">⌘K</strong> or <strong className="text-[#7BD7CA] font-mono">Ctrl+K</strong> anytime to open Global Search across students, branches, and exams.
          </p>
          <p>
            Toggle <strong className="text-[#7BD7CA]">বাং / EN</strong> in the top bar to preview live Bangla and English typography compatibility.
          </p>
          <p>
            Explore <strong className="text-[#F2F7F9]">Examinations</strong> for the distraction-free Online MCQ runner, interactive OMR bubble review, and split-view Written script evaluator.
          </p>
        </div>
      </Modal>

      <ReceiptModal
        invoice={receiptInvoice}
        onClose={() => setReceiptInvoice(null)}
        onPrinted={() => pushToast('Print dialog opened', receiptInvoice?.receiptNo)}
      />

      <ToastContainer
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}

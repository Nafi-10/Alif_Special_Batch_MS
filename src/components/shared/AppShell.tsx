import React, { useMemo, useState } from 'react';
import {
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  CreditCard,
  FileBarChart2,
  FileCheck2,
  GraduationCap,
  LayoutDashboard,
  Layers,
  Menu,
  MessageSquare,
  Palette,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Users,
  Video,
  X,
} from 'lucide-react';
import { LangCode, PortalRole } from '@/src/types/erp';
import { ASSETS, BRANCHES, I18N, NOTICES } from '@/src/data/mockData';
import { Avatar, Button, IconButton } from '@/src/components/ui/Primitives';
import { FeatureGuideDropdown } from '@/src/components/shared/FeatureGuideDropdown';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
  collapsible?: boolean;
}

export const getNavGroups = (role: PortalRole, lang: LangCode): NavGroup[] => {
  const t = I18N[lang];
  if (role === 'admin') {
    return [
      {
        label: lang === 'en' ? 'Core' : 'মূল মডিউল',
        items: [
          { id: 'overview', label: t.dashboard, icon: <LayoutDashboard className="h-4 w-4" /> },
          { id: 'branches', label: t.branches, icon: <Building2 className="h-4 w-4" /> },
          { id: 'admissions', label: t.admissions, icon: <UserPlus className="h-4 w-4" />, badge: '14' },
          { id: 'students', label: t.students, icon: <Users className="h-4 w-4" /> },
        ],
      },
      {
        label: lang === 'en' ? 'Academics & Exams' : 'একাডেমিক ও পরীক্ষা',
        collapsible: true,
        items: [
          { id: 'universities', label: t.universities, icon: <GraduationCap className="h-4 w-4" /> },
          { id: 'academics', label: t.academics, icon: <BookOpen className="h-4 w-4" /> },
          { id: 'classes', label: t.classes, icon: <CalendarDays className="h-4 w-4" /> },
          { id: 'attendance', label: t.attendance, icon: <UserCheck className="h-4 w-4" /> },
          { id: 'exams', label: t.exams, icon: <FileCheck2 className="h-4 w-4" /> },
        ],
      },
      {
        label: lang === 'en' ? 'Operations' : 'পরিচালনা',
        collapsible: true,
        items: [
          { id: 'finance', label: t.finance, icon: <CreditCard className="h-4 w-4" /> },
          { id: 'teachers', label: t.teachers, icon: <ShieldCheck className="h-4 w-4" /> },
          { id: 'communication', label: t.communication, icon: <MessageSquare className="h-4 w-4" /> },
          { id: 'reports', label: t.reports, icon: <FileBarChart2 className="h-4 w-4" /> },
        ],
      },
      {
        label: lang === 'en' ? 'System' : 'সিস্টেম',
        items: [
          { id: 'settings', label: t.settings, icon: <Settings className="h-4 w-4" /> },
          { id: 'design-system', label: t.designSystem, icon: <Palette className="h-4 w-4" /> },
        ],
      },
    ];
  }

  if (role === 'teacher') {
    return [
      {
        label: lang === 'en' ? 'Teaching Workspace' : 'শিক্ষক ওয়ার্কস্পেস',
        items: [
          { id: 't-dashboard', label: t.dashboard, icon: <LayoutDashboard className="h-4 w-4" /> },
          { id: 't-batches', label: lang === 'en' ? 'My Batches' : 'আমার ব্যাচ', icon: <Layers className="h-4 w-4" /> },
          { id: 't-students', label: lang === 'en' ? 'Student Directory' : 'শিক্ষার্থী', icon: <Users className="h-4 w-4" /> },
          { id: 't-timetable', label: lang === 'en' ? 'Class Timetable' : 'রুটিন', icon: <CalendarDays className="h-4 w-4" /> },
          { id: 't-attendance', label: lang === 'en' ? 'Mark Attendance' : 'উপস্থিতি গ্রহণ', icon: <UserCheck className="h-4 w-4" /> },
        ],
      },
      {
        label: lang === 'en' ? 'Content & Evaluation' : 'কনটেন্ট ও মূল্যায়ন',
        items: [
          { id: 't-materials', label: lang === 'en' ? 'Course Materials' : 'লেকচার শিট', icon: <BookOpen className="h-4 w-4" /> },
          { id: 't-assignments', label: lang === 'en' ? 'Assignments' : 'অ্যাসাইনমেন্ট', icon: <ClipboardCheck className="h-4 w-4" /> },
          { id: 't-qbank', label: lang === 'en' ? 'Question Bank' : 'প্রশ্ন ব্যাংক', icon: <FileCheck2 className="h-4 w-4" /> },
          { id: 't-evaluations', label: lang === 'en' ? 'Written Grading' : 'খাতা মূল্যায়ন', icon: <FileCheck2 className="h-4 w-4" />, badge: '3' },
          { id: 't-monitoring', label: lang === 'en' ? 'Exam Monitoring' : 'পরীক্ষা পর্যবেক্ষণ', icon: <ShieldCheck className="h-4 w-4" /> },
          { id: 't-performance', label: lang === 'en' ? 'Student Progress' : 'পারফরম্যান্স', icon: <FileBarChart2 className="h-4 w-4" /> },
        ],
      },
      {
        label: lang === 'en' ? 'General' : 'অন্যান্য',
        items: [
          { id: 't-notices', label: lang === 'en' ? 'Notices' : 'নোটিশ', icon: <MessageSquare className="h-4 w-4" /> },
          { id: 't-profile', label: lang === 'en' ? 'Profile & Schedule' : 'প্রোফাইল', icon: <Settings className="h-4 w-4" /> },
        ],
      },
    ];
  }

  if (role === 'student') {
    return [
      {
        label: lang === 'en' ? 'Learning Hub' : 'শিক্ষার্থী পোর্টাল',
        items: [
          { id: 's-dashboard', label: t.dashboard, icon: <LayoutDashboard className="h-4 w-4" /> },
          { id: 's-courses', label: lang === 'en' ? 'Courses & Batches' : 'কোর্স ও ব্যাচ', icon: <BookOpen className="h-4 w-4" /> },
          { id: 's-routine', label: lang === 'en' ? 'Class Routine' : 'ক্লাস রুটিন', icon: <CalendarDays className="h-4 w-4" /> },
          { id: 's-online-classes', label: lang === 'en' ? 'Online Classes' : 'অনলাইন ক্লাস', icon: <Video className="h-4 w-4" /> },
          { id: 's-materials', label: lang === 'en' ? 'Materials & Videos' : 'স্টাডি মেটেরিয়াল', icon: <Layers className="h-4 w-4" /> },
          { id: 's-assignments', label: lang === 'en' ? 'Assignments' : 'অ্যাসাইনমেন্ট', icon: <ClipboardCheck className="h-4 w-4" /> },
        ],
      },
      {
        label: lang === 'en' ? 'Assessment' : 'পরীক্ষা ও ফলাফল',
        items: [
          { id: 's-exams', label: lang === 'en' ? 'Exams & Practice' : 'পরীক্ষা ও অনুশীলন', icon: <FileCheck2 className="h-4 w-4" />, badge: 'Live' },
          { id: 's-results', label: lang === 'en' ? 'Results & Analytics' : 'ফলাফল বিশ্লেষণ', icon: <FileBarChart2 className="h-4 w-4" /> },
          { id: 's-merit', label: lang === 'en' ? 'Merit Ranking' : 'মেধা তালিকা', icon: <GraduationCap className="h-4 w-4" /> },
        ],
      },
      {
        label: lang === 'en' ? 'Account' : 'অ্যাকাউন্ট',
        items: [
          { id: 's-payments', label: lang === 'en' ? 'Payment History' : 'পেমেন্ট তথ্য', icon: <CreditCard className="h-4 w-4" /> },
          { id: 's-notices', label: lang === 'en' ? 'Notices' : 'নোটিশ', icon: <MessageSquare className="h-4 w-4" /> },
          { id: 's-profile', label: lang === 'en' ? 'Profile' : 'প্রোফাইল', icon: <Settings className="h-4 w-4" /> },
        ],
      },
    ];
  }

  return [
    {
      label: lang === 'en' ? 'Guardian Overview' : 'অভিভাবক পোর্টাল',
      items: [
        { id: 'g-dashboard', label: t.dashboard, icon: <LayoutDashboard className="h-4 w-4" /> },
        { id: 'g-profile', label: lang === 'en' ? 'Student Profile' : 'শিক্ষার্থীর প্রোফাইল', icon: <Users className="h-4 w-4" /> },
        { id: 'g-attendance', label: lang === 'en' ? 'Attendance History' : 'উপস্থিতি তথ্য', icon: <UserCheck className="h-4 w-4" /> },
        { id: 'g-exams', label: lang === 'en' ? 'Exam Performance' : 'পরীক্ষার ফলাফল', icon: <FileBarChart2 className="h-4 w-4" /> },
        { id: 'g-routine', label: lang === 'en' ? 'Class Routine' : 'ক্লাস রুটিন', icon: <CalendarDays className="h-4 w-4" /> },
        { id: 'g-payments', label: lang === 'en' ? 'Fees & Receipts' : 'ফি ও রিসিট', icon: <CreditCard className="h-4 w-4" /> },
        { id: 'g-notices', label: lang === 'en' ? 'Notifications' : 'নোটিশ', icon: <Bell className="h-4 w-4" /> },
        { id: 'g-contact', label: lang === 'en' ? 'Contact Center' : 'যোগাযোগ', icon: <MessageSquare className="h-4 w-4" /> },
      ],
    },
  ];
};

const PORTAL_PROFILE: Record<PortalRole, { name: string; role: string; avatar: string }> = {
  admin: { name: 'Rafiqul Islam', role: 'Central Director', avatar: ASSETS.avatarAdmin },
  teacher: { name: 'Dr. Farhana Yasmin', role: 'Senior Physics Faculty', avatar: ASSETS.avatarTeacher },
  student: { name: 'Mir Shakib', role: 'ENG-26-1042 · BUET A1', avatar: ASSETS.avatarStudent },
  guardian: { name: 'Mir Abdul Karim', role: 'Guardian · 2 Linked', avatar: ASSETS.avatarGuardian },
};

interface AppShellProps {
  portal: PortalRole;
  onPortalChange: (portal: PortalRole) => void;
  activeRoute: string;
  onNavigate: (route: string) => void;
  selectedBranch: string;
  onBranchChange: (branchId: string) => void;
  session: string;
  onSessionChange: (session: string) => void;
  lang: LangCode;
  onLangChange: (lang: LangCode) => void;
  onOpenSearch: () => void;
  onQuickAction: () => void;
  onOpenHelp: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  portal,
  onPortalChange,
  activeRoute,
  onNavigate,
  selectedBranch,
  onBranchChange,
  session,
  onSessionChange,
  lang,
  onLangChange,
  onOpenSearch,
  onQuickAction,
  onOpenHelp,
  children,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navSearch, setNavSearch] = useState('');
  const [closedGroups, setClosedGroups] = useState<string[]>([]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const t = I18N[lang];
  const groups = useMemo(() => getNavGroups(portal, lang), [portal, lang]);

  const filteredGroups = useMemo(() => {
    const q = navSearch.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter((i) => i.label.toLowerCase().includes(q)),
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, navSearch]);

  const activeLabel = useMemo(() => {
    for (const g of groups) {
      const found = g.items.find((i) => i.id === activeRoute);
      if (found) return found.label;
    }
    return t.dashboard;
  }, [groups, activeRoute, t.dashboard]);

  const profile = PORTAL_PROFILE[portal];
  const portalLabel =
    portal === 'admin'
      ? t.portalAdmin
      : portal === 'teacher'
      ? t.portalTeacher
      : portal === 'student'
      ? t.portalStudent
      : t.portalGuardian;

  const toggleGroup = (label: string) => {
    setClosedGroups((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  };

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  /* Mobile bottom navigation for Student & Guardian portals */
  const mobileBottomItems =
    portal === 'student'
      ? [
          { id: 's-dashboard', label: 'Home', icon: <LayoutDashboard className="h-4 w-4" /> },
          { id: 's-routine', label: 'Routine', icon: <CalendarDays className="h-4 w-4" /> },
          { id: 's-exams', label: 'Exams', icon: <FileCheck2 className="h-4 w-4" /> },
          { id: 's-results', label: 'Results', icon: <FileBarChart2 className="h-4 w-4" /> },
          { id: 's-profile', label: 'Profile', icon: <Users className="h-4 w-4" /> },
        ]
      : portal === 'guardian'
      ? [
          { id: 'g-dashboard', label: 'Home', icon: <LayoutDashboard className="h-4 w-4" /> },
          { id: 'g-attendance', label: 'Attend.', icon: <UserCheck className="h-4 w-4" /> },
          { id: 'g-exams', label: 'Exams', icon: <FileBarChart2 className="h-4 w-4" /> },
          { id: 'g-payments', label: 'Fees', icon: <CreditCard className="h-4 w-4" /> },
          { id: 'g-contact', label: 'Contact', icon: <MessageSquare className="h-4 w-4" /> },
        ]
      : null;

  const sidebarContent = (isMobile = false) => (
    <div className="flex flex-col h-full bg-[#0A1216] border-r border-[#218688]/28">
      {/* Brand header */}
      <div className="h-14 flex items-center justify-between px-4 border-b border-[#218688]/22 shrink-0">
        <button
          type="button"
          onClick={() => handleNavClick(groups[0].items[0].id)}
          className="flex items-center gap-2.5 min-w-0 cursor-pointer"
        >
          <div className="h-7 w-7 rounded-md bg-[#7BD7CA] text-[#0A1216] flex items-center justify-center font-bold text-sm shrink-0">
            S
          </div>
          {(!collapsed || isMobile) && (
            <span className="text-[15px] font-semibold tracking-tight text-[#F2F7F9] whitespace-nowrap truncate">
              {t.brand}
            </span>
          )}
        </button>
        {isMobile ? (
          <IconButton label="Close menu" size="sm" onClick={() => setMobileOpen(false)}>
            <X className="h-4 w-4" />
          </IconButton>
        ) : (
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="h-6 w-6 rounded hover:bg-[#0C272A] text-[#7E9F97] hover:text-[#F2F7F9] flex items-center justify-center cursor-pointer transition-surface shrink-0"
          >
            {collapsed ? (
              <ChevronRight className="h-3.5 w-3.5" />
            ) : (
              <ChevronLeft className="h-3.5 w-3.5" />
            )}
          </button>
        )}
      </div>

      {/* Portal switcher + Branch & nav search */}
      {(!collapsed || isMobile) && (
        <div className="px-3 pt-3 pb-2 space-y-2.5 border-b border-[#218688]/18 shrink-0">
          <div>
            <div className="text-[10px] font-medium text-[#7E9F97] uppercase tracking-wider px-1 mb-1">
              {lang === 'en' ? 'Active Portal' : 'পোর্টাল নির্বাচন'}
            </div>
            <div className="grid grid-cols-2 gap-1 p-0.5 rounded-md bg-[#0A1F22] border border-[#218688]/25">
              {(
                [
                  { id: 'admin', label: lang === 'bn' ? 'অ্যাডমিন' : 'Admin' },
                  { id: 'teacher', label: lang === 'bn' ? 'শিক্ষক' : 'Teacher' },
                  { id: 'student', label: lang === 'bn' ? 'শিক্ষার্থী' : 'Student' },
                  { id: 'guardian', label: lang === 'bn' ? 'অভিভাবক' : 'Guardian' },
                ] as { id: PortalRole; label: string }[]
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onPortalChange(p.id);
                    setMobileOpen(false);
                  }}
                  className={`h-7 rounded text-[11px] font-medium transition-surface cursor-pointer whitespace-nowrap ${
                    portal === p.id
                      ? 'bg-[#0C272A] text-[#7BD7CA] border border-[#218688]/55'
                      : 'text-[#B6D0C7] hover:text-[#F2F7F9] border border-transparent'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <Search className="h-3.5 w-3.5 text-[#7E9F97] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              placeholder={lang === 'en' ? 'Filter menu...' : 'মেনু খুঁজুন...'}
              className="w-full h-8 pl-8 pr-2.5 rounded-md text-xs bg-[#0A1F22] text-[#F2F7F9] placeholder:text-[#6B8E86] border border-[#218688]/25 focus:border-[#7BD7CA] focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Navigation groups */}
      <nav className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-2.5 py-3 space-y-4">
        {filteredGroups.map((group) => {
          const isClosed = !navSearch && closedGroups.includes(group.label);
          return (
            <div key={group.label}>
              {(!collapsed || isMobile) && (
                <button
                  type="button"
                  onClick={() => group.collapsible && toggleGroup(group.label)}
                  className={`w-full flex items-center justify-between px-2 mb-1.5 text-[11px] font-medium text-[#7E9F97] tracking-wide ${
                    group.collapsible ? 'hover:text-[#B6D0C7] cursor-pointer' : 'cursor-default'
                  }`}
                >
                  <span className="truncate">{group.label}</span>
                  {group.collapsible && (
                    <ChevronDown
                      className={`h-3 w-3 transition-transform ${isClosed ? '-rotate-90' : ''}`}
                    />
                  )}
                </button>
              )}
              {!isClosed && (
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const active = activeRoute === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        title={collapsed && !isMobile ? item.label : undefined}
                        className={`w-full h-8.5 px-2.5 rounded-md flex items-center justify-between gap-2 text-[13px] transition-surface cursor-pointer ${
                          active
                            ? 'bg-[#0C272A] text-[#7BD7CA] font-medium border border-[#218688]/45'
                            : 'text-[#B6D0C7] hover:text-[#F2F7F9] hover:bg-[#0C272A]/60 border border-transparent'
                        } ${collapsed && !isMobile ? 'justify-center px-0' : ''}`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className={`shrink-0 ${active ? 'text-[#3BDFDE]' : 'text-[#7E9F97]'}`}>
                            {item.icon}
                          </span>
                          {(!collapsed || isMobile) && (
                            <span className="truncate">{item.label}</span>
                          )}
                        </span>
                        {(!collapsed || isMobile) && item.badge && (
                          <span className="text-[11px] text-[#7BD7CA] tabular-nums font-medium shrink-0">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom Profile */}
      <div className="p-3 border-t border-[#218688]/22 shrink-0">
        <div
          className={`flex items-center gap-2.5 ${collapsed && !isMobile ? 'justify-center' : ''}`}
        >
          <Avatar name={profile.name} src={profile.avatar} size="md" />
          {(!collapsed || isMobile) && (
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-[#F2F7F9] truncate">{profile.name}</div>
              <div className="text-[11px] text-[#7E9F97] truncate">{profile.role}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen flex bg-[#0A1F22] text-[#F2F7F9] ${lang === 'bn' ? 'lang-bn' : ''}`}>
      {/* Desktop fixed sidebar */}
      <aside
        className={`hidden lg:block fixed inset-y-0 left-0 z-40 h-screen transition-[width] duration-200 ${
          collapsed ? 'w-[64px]' : 'w-[252px]'
        }`}
      >
        {sidebarContent(false)}
      </aside>

      {/* Mobile sidebar drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#040B0D]/80"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-[272px] max-w-[85vw] h-full z-10">{sidebarContent(true)}</div>
        </div>
      )}

      {/* Main Content Area */}
      <div
        className={`flex-1 min-w-0 flex flex-col transition-[padding-left] duration-200 ${
          collapsed ? 'lg:pl-[64px]' : 'lg:pl-[252px]'
        }`}
      >
        {/* Clean Enterprise Topbar */}
        <header className="sticky top-0 z-30 h-14 px-3 sm:px-4 lg:px-6 flex items-center justify-between gap-2 sm:gap-4 bg-[#0A1216]/95 backdrop-blur-sm border-b border-[#218688]/25 shrink-0">
          {/* Left: Mobile toggle + Breadcrumb */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <div className="lg:hidden shrink-0">
              <IconButton
                label="Open navigation"
                size="sm"
                onClick={() => setMobileOpen(true)}
              >
                <Menu className="h-4 w-4" />
              </IconButton>
            </div>
            <div className="flex items-center gap-2 text-[13px] min-w-0">
              <span className="text-[#7E9F97] hidden sm:inline whitespace-nowrap">
                {portalLabel}
              </span>
              <span className="text-[#218688] hidden sm:inline">/</span>
              <span className="text-[#F2F7F9] font-medium truncate">{activeLabel}</span>
            </div>
          </div>

          {/* Right: Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Global search button */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="hidden md:flex items-center gap-2 h-8 px-3 rounded-md bg-[#0A1F22] border border-[#218688]/30 hover:border-[#218688] text-xs text-[#7E9F97] hover:text-[#F2F7F9] transition-surface cursor-pointer whitespace-nowrap"
            >
              <Search className="h-3.5 w-3.5" />
              <span>{t.searchPlaceholder}</span>
              <span className="ml-2 text-[10px] font-mono text-[#7E9F97] border border-[#218688]/35 px-1.5 rounded">
                ⌘K
              </span>
            </button>

            {/* Session selector */}
            <select
              aria-label="Academic Session"
              value={session}
              onChange={(e) => onSessionChange(e.target.value)}
              className="hidden xl:block h-8 px-2.5 rounded-md bg-[#0A1F22] border border-[#218688]/30 text-xs text-[#B6D0C7] focus:border-[#7BD7CA] focus:outline-none cursor-pointer"
            >
              <option value="2025-26">2025–26</option>
              <option value="2024-25">2024–25</option>
            </select>

            {/* Branch selector (Admin) */}
            {portal === 'admin' && (
              <select
                aria-label="Select Branch"
                value={selectedBranch}
                onChange={(e) => onBranchChange(e.target.value)}
                className="hidden sm:block h-8 px-2.5 rounded-md bg-[#0A1F22] border border-[#218688]/30 text-xs text-[#F2F7F9] focus:border-[#7BD7CA] focus:outline-none cursor-pointer"
              >
                <option value="all">{t.allBranches}</option>
                {BRANCHES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {lang === 'en' ? b.name : b.nameBn}
                  </option>
                ))}
              </select>
            )}

            {/* EN / BN language toggle */}
            <button
              type="button"
              data-no-bn
              onClick={() => onLangChange(lang === 'en' ? 'bn' : 'en')}
              className="h-8 px-2.5 rounded-md bg-[#0A1F22] border border-[#218688]/30 hover:border-[#7BD7CA] text-xs font-medium text-[#7BD7CA] transition-surface cursor-pointer whitespace-nowrap"
              title="Switch English / Bangla"
            >
              {lang === 'en' ? 'বাং' : 'EN'}
            </button>

            {/* Notification center */}
            <div className="relative">
              <IconButton
                label="Notifications"
                size="sm"
                variant="bordered"
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setProfileOpen(false);
                }}
              >
                <Bell className="h-3.5 w-3.5" />
              </IconButton>
              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setNotifOpen(false)} />
                  <div className="fixed left-3 right-3 top-[60px] sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 z-40 sm:w-80 rounded-lg bg-[#0A1216] border border-[#218688]/45 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.85)] overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-[#218688]/25">
                      <span className="text-xs font-semibold text-[#F2F7F9]">
                        Notifications
                      </span>
                      <span className="text-[11px] text-[#7BD7CA] tabular-nums">
                        {NOTICES.length} recent
                      </span>
                    </div>
                    <div className="divide-y divide-[#218688]/18 max-h-72 overflow-y-auto">
                      {NOTICES.map((n) => (
                        <div key={n.id} className="px-4 py-3 hover:bg-[#0C272A] transition-surface">
                          <div className="text-xs font-medium text-[#F2F7F9]">{n.title}</div>
                          <div className="text-[11px] text-[#7E9F97] mt-0.5">
                            {n.channel} · {n.branch} · {n.date}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            <FeatureGuideDropdown
              lang={lang}
              onJump={(targetPortal, targetRoute) => {
                if (targetPortal !== portal) {
                  onPortalChange(targetPortal);
                }
                window.setTimeout(() => onNavigate(targetRoute), 0);
              }}
            />

            {/* Primary quick action (desktop & wider tablets only; mobile uses page header CTA) */}
            {portal === 'admin' && (
              <div className="hidden md:flex shrink-0">
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Plus className="h-3.5 w-3.5" />}
                  onClick={onQuickAction}
                >
                  {t.quickAction}
                </Button>
              </div>
            )}

            {/* Profile dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((o) => !o);
                  setNotifOpen(false);
                }}
                className="flex items-center rounded-md cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7BD7CA]"
                aria-label="Open profile menu"
              >
                <Avatar name={profile.name} src={profile.avatar} size="sm" />
              </button>
              {profileOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setProfileOpen(false)} />
                  <div className="absolute right-0 mt-2 z-40 w-56 rounded-lg bg-[#0A1216] border border-[#218688]/45 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.85)] p-1.5">
                    <div className="px-3 py-2 border-b border-[#218688]/20 mb-1">
                      <div className="text-xs font-semibold text-[#F2F7F9]">{profile.name}</div>
                      <div className="text-[11px] text-[#7E9F97]">{profile.role}</div>
                    </div>
                    {(['admin', 'teacher', 'student', 'guardian'] as PortalRole[]).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => {
                          onPortalChange(p);
                          setProfileOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 rounded text-xs cursor-pointer transition-surface ${
                          portal === p
                            ? 'bg-[#0C272A] text-[#7BD7CA]'
                            : 'text-[#B6D0C7] hover:bg-[#0C272A] hover:text-[#F2F7F9]'
                        }`}
                      >
                        Switch to {p.charAt(0).toUpperCase() + p.slice(1)} Portal
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Scrollable Workspace Content */}
        <main className={`flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1600px] w-full mx-auto ${mobileBottomItems ? 'pb-24 lg:pb-8' : 'pb-10'}`}>
          {children}
        </main>

        <footer className="shrink-0 border-t border-[#218688]/20 px-4 py-3 text-center text-[11px] text-[#7E9F97]">
          This is designed and Developed By{' '}
          <a
            href="https://www.canveliqsoft.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#7BD7CA] hover:text-[#A5E6DD] transition-surface"
          >
            CanveliqSoft
          </a>
        </footer>
      </div>

      {/* Mobile Bottom Navigation (Student & Guardian Portals) */}
      {mobileBottomItems && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-[#0A1216]/95 backdrop-blur-md border-t border-[#218688]/30 grid grid-cols-5 px-1"
        >
          {mobileBottomItems.map((item) => {
            const active = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium cursor-pointer transition-surface ${
                  active ? 'text-[#7BD7CA]' : 'text-[#7E9F97] hover:text-[#F2F7F9]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
};

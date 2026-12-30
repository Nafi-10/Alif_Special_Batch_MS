import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, ChevronDown, X } from 'lucide-react';
import { LangCode, PortalRole } from '@/src/types/erp';

interface GuideItem {
  title: string;
  steps: string[];
  target?: { portal: PortalRole; route: string; label: string };
}

interface GuideTab {
  id: string;
  label: string;
  items: GuideItem[];
}

const GUIDE_DATA: Record<LangCode, GuideTab[]> = {
  en: [
    {
      id: 'start',
      label: 'Quick Start',
      items: [
        {
          title: 'Switch Between Portals',
          steps: [
            'Use the Active Portal switcher in the left sidebar or your profile menu.',
            'Explore Admin, Teacher, Student, and Guardian layouts with tailored navigation.',
          ],
        },
        {
          title: 'Global Search (⌘K / Ctrl+K)',
          steps: [
            'Click the search box in the top bar or press ⌘K / Ctrl+K.',
            'Jump directly to students, rolls, branches, or upcoming examinations.',
          ],
        },
        {
          title: 'Bilingual EN / বাংলা Mode',
          steps: [
            'Click the বাং / EN button in the top bar to switch the entire interface.',
            'Charts, tables, forms, modals, numbers, and receipts adapt instantly.',
          ],
        },
        {
          title: 'Fixed & Collapsible Sidebar',
          steps: [
            'The side navigation stays locked while the main page scrolls.',
            'Click the chevron beside Shikhon ERP to collapse or expand it anytime.',
          ],
        },
      ],
    },
    {
      id: 'admin',
      label: 'Admin Tools',
      items: [
        {
          title: 'Branch & Session Filtering',
          steps: [
            'Select a specific branch (Dhaka, Khulna, Rajshahi, Chattogram, Sylhet) or academic session from the top bar.',
            'Dashboard KPIs and student rosters update immediately.',
          ],
          target: { portal: 'admin', route: 'branches', label: 'Branches' },
        },
        {
          title: 'Admissions & Bulk Import',
          steps: [
            'Click New Admission to register an enquiry or upload CSV/XLSX rosters via Bulk Import.',
            'Approve, reject, or move applicants straight to enrolled status.',
          ],
          target: { portal: 'admin', route: 'admissions', label: 'Admissions' },
        },
        {
          title: 'Student Directory & Profile Drawer',
          steps: [
            'Search, sort, toggle columns, select multiple rows for bulk SMS or batch actions.',
            'Click any student row to inspect academics, attendance, payments, and documents.',
          ],
          target: { portal: 'admin', route: 'students', label: 'Students' },
        },
        {
          title: 'Finance & Printable Money Receipts',
          steps: [
            'Use Collect Payment to record bKash, Nagad, Bank, Cash, or Card payments.',
            'Click Print on any invoice to preview and print a bilingual BDT receipt.',
          ],
          target: { portal: 'admin', route: 'finance', label: 'Finance' },
        },
        {
          title: 'University GPA Eligibility Checker',
          steps: [
            'Enter SSC and HSC GPAs to see live eligibility for DU, BUET, MBBS, CKRUET, GST, and JU.',
          ],
          target: { portal: 'admin', route: 'universities', label: 'Universities' },
        },
      ],
    },
    {
      id: 'exams',
      label: 'Exams & OMR',
      items: [
        {
          title: 'Online MCQ Exam Runner',
          steps: [
            'Launch a distraction-free exam with live countdown timer and diagram questions.',
            'Mark items for review, jump via the Question Navigator, and submit for instant negative-marked scoring.',
          ],
          target: { portal: 'admin', route: 'exams', label: 'Open Exams' },
        },
        {
          title: 'OMR Scan & Manual Correction',
          steps: [
            'Open the OMR Management tab to upload batch scans and review detected sheets.',
            'Click any bubble in low-confidence amber rows to manually override before approving.',
          ],
          target: { portal: 'admin', route: 'exams', label: 'OMR Suite' },
        },
        {
          title: 'Written Script Evaluation',
          steps: [
            'Switch to Written Evaluation to view scanned pages beside question-wise marks entry.',
            'Add evaluator feedback and click Approve Evaluation to publish scores.',
          ],
          target: { portal: 'admin', route: 'exams', label: 'Written UI' },
        },
        {
          title: '5-Step Exam Creation Wizard',
          steps: [
            'Click Create Exam to configure basic info, negative marks, question bank items, branches, and publish date.',
          ],
          target: { portal: 'admin', route: 'exams', label: 'Create Exam' },
        },
      ],
    },
    {
      id: 'portals',
      label: 'Other Portals',
      items: [
        {
          title: 'Teacher Portal',
          steps: [
            'View assigned batches, take quick roll call attendance, upload sheets, and grade written scripts.',
          ],
          target: { portal: 'teacher', route: 't-dashboard', label: 'Teacher' },
        },
        {
          title: 'Student Portal',
          steps: [
            'Mobile-first learning hub with live Online MCQ tests, subject analytics, merit rank, routine, and fee receipts.',
          ],
          target: { portal: 'student', route: 's-dashboard', label: 'Student' },
        },
        {
          title: 'Guardian Portal',
          steps: [
            'Switch between linked students to monitor attendance, exam trends, notices, and download receipts.',
          ],
          target: { portal: 'guardian', route: 'g-dashboard', label: 'Guardian' },
        },
        {
          title: 'Design System Showcase',
          steps: [
            'Review color tokens, Bangla & English typography, button states, forms, skeletons, and dialogs.',
          ],
          target: { portal: 'admin', route: 'design-system', label: 'Tokens' },
        },
      ],
    },
  ],
  bn: [
    {
      id: 'start',
      label: 'শুরু করুন',
      items: [
        {
          title: 'পোর্টাল পরিবর্তন করুন',
          steps: [
            'বাম পাশের সাইডবার অথবা প্রোফাইল মেনু থেকে পোর্টাল নির্বাচন করুন।',
            'অ্যাডমিন, শিক্ষক, শিক্ষার্থী ও অভিভাবক পোর্টাল আলাদাভাবে ব্যবহার করতে পারবেন।',
          ],
        },
        {
          title: 'দ্রুত অনুসন্ধান (⌘K / Ctrl+K)',
          steps: [
            'উপরের সার্চ বারে ক্লিক করুন অথবা কীবোর্ডে ⌘K / Ctrl+K চাপুন।',
            'যেকোনো শিক্ষার্থী, রোল, শাখা বা পরীক্ষায় সরাসরি চলে যান।',
          ],
        },
        {
          title: 'বাংলা ও ইংরেজি ভাষা পরিবর্তন',
          steps: [
            'উপরের বারের বাং / EN বাটনে ক্লিক করে পুরো অ্যাপের ভাষা পরিবর্তন করুন।',
            'চার্ট, টেবিল, ফর্ম, সংখ্যা ও মানি রিসিট সাথে সাথেই পরিবর্তিত হবে।',
          ],
        },
        {
          title: 'স্থির ও সংকুচিত সাইডবার',
          steps: [
            'মূল পেজ স্ক্রল করলেও বাম পাশের মেনু বারটি স্থির থাকবে।',
            'লোগোর পাশের তীর বাটনে ক্লিক করে সাইডবার ছোট বা বড় করুন।',
          ],
        },
      ],
    },
    {
      id: 'admin',
      label: 'অ্যাডমিন টুলস',
      items: [
        {
          title: 'শাখা ও সেশন ফিল্টার',
          steps: [
            'উপরের বার থেকে নির্দিষ্ট শাখা (ঢাকা, খুলনা, রাজশাহী, চট্টগ্রাম, সিলেট) বা শিক্ষাবর্ষ বেছে নিন।',
            'ড্যাশবোর্ডের তথ্য ও তালিকা তাৎক্ষণিকভাবে হালনাগাদ হবে।',
          ],
          target: { portal: 'admin', route: 'branches', label: 'শাখা দেখুন' },
        },
        {
          title: 'ভর্তি ও বাল্ক ইমপোর্ট',
          steps: [
            'নতুন ভর্তি বাটনে ক্লিক করে আবেদন নিন অথবা CSV/Excel ফাইল ইমপোর্ট করুন।',
            'আবেদন যাচাই, অনুমোদন বা বাতিল করে সরাসরি ভর্তি সম্পন্ন করুন।',
          ],
          target: { portal: 'admin', route: 'admissions', label: 'ভর্তি' },
        },
        {
          title: 'শিক্ষার্থী তালিকা ও প্রোফাইল ড্রয়ার',
          steps: [
            'সার্চ, সর্টিং, কলাম লুকানো এবং একাধিক শিক্ষার্থী নির্বাচন করে একসাথে এসএমএস পাঠান।',
            'যেকোনো সারিতে ক্লিক করে বিস্তারিত প্রোফাইল, পেমেন্ট ও নথি দেখুন।',
          ],
          target: { portal: 'admin', route: 'students', label: 'শিক্ষার্থী' },
        },
        {
          title: 'অর্থ ও প্রিন্টযোগ্য মানি রিসিট',
          steps: [
            'পেমেন্ট গ্রহণ বাটনে ক্লিক করে বিকাশ, নগদ, ব্যাংক বা ক্যাশ পেমেন্ট সংরক্ষণ করুন।',
            'যেকোনো ইনভয়েসের প্রিন্ট বাটনে ক্লিক করে বাংলা বা ইংরেজি রিসিট প্রিন্ট করুন।',
          ],
          target: { portal: 'admin', route: 'finance', label: 'অর্থ ও ফি' },
        },
        {
          title: 'বিশ্ববিদ্যালয় জিপিএ যোগ্যতা যাচাই',
          steps: [
            'এসএসসি ও এইচএসসি জিপিএ লিখে ঢাবি, বুয়েট, মেডিকেল, গুচ্ছ ও জাবিতে যোগ্যতা যাচাই করুন।',
          ],
          target: { portal: 'admin', route: 'universities', label: 'বিশ্ববিদ্যালয়' },
        },
      ],
    },
    {
      id: 'exams',
      label: 'পরীক্ষা ও ওএমআর',
      items: [
        {
          title: 'অনলাইন এমসিকিউ পরীক্ষা',
          steps: [
            'লাইভ টাইমার ও চিত্রভিত্তিক প্রশ্নসহ মনোযোগী পরীক্ষার পরিবেশ চালু করুন।',
            'পুনর্বিবেচনার জন্য প্রশ্ন চিহ্নিত করুন এবং জমা দিয়ে তাৎক্ষণিক নেগেটিভ মার্কসহ ফলাফল দেখুন।',
          ],
          target: { portal: 'admin', route: 'exams', label: 'পরীক্ষা খুলুন' },
        },
        {
          title: 'ওএমআর স্ক্যান ও সংশোধন',
          steps: [
            'ওএমআর ব্যবস্থাপনা ট্যাবে গিয়ে স্ক্যান ফাইল আপলোড ও ফলাফল পর্যালোচনা করুন।',
            'কম নিশ্চিততার হলুদ সারিতে যেকোনো বৃত্তে ক্লিক করে ম্যানুয়ালি সংশোধন ও অনুমোদন দিন।',
          ],
          target: { portal: 'admin', route: 'exams', label: 'ওএমআর' },
        },
        {
          title: 'লিখিত খাতা মূল্যায়ন',
          steps: [
            'বাম পাশে স্ক্যান করা উত্তরপত্র দেখে ডান পাশে প্রশ্নভিত্তিক নম্বর ও মন্তব্য লিখুন।',
            'মূল্যায়ন অনুমোদন বাটনে ক্লিক করে চূড়ান্ত নম্বর প্রকাশ করুন।',
          ],
          target: { portal: 'admin', route: 'exams', label: 'লিখিত মূল্যায়ন' },
        },
        {
          title: '৫-ধাপের পরীক্ষা তৈরি উইজার্ড',
          steps: [
            'পরীক্ষা তৈরি করুন বাটনে ক্লিক করে সময়, নেগেটিভ মার্ক, প্রশ্ন ব্যাংক ও শাখা নির্বাচন করে প্রকাশ করুন।',
          ],
          target: { portal: 'admin', route: 'exams', label: 'তৈরি করুন' },
        },
      ],
    },
    {
      id: 'portals',
      label: 'অন্যান্য পোর্টাল',
      items: [
        {
          title: 'শিক্ষক পোর্টাল',
          steps: [
            'নির্ধারিত ব্যাচ, উপস্থিতি গ্রহণ, লেকচার শিট আপলোড এবং লিখিত খাতা মূল্যায়ন করুন।',
          ],
          target: { portal: 'teacher', route: 't-dashboard', label: 'শিক্ষক' },
        },
        {
          title: 'শিক্ষার্থী পোর্টাল',
          steps: [
            'মোবাইল-বান্ধব ড্যাশবোর্ড থেকে লাইভ এমসিকিউ পরীক্ষা, ফলাফল বিশ্লেষণ, মেধাক্রম ও রিসিট দেখুন।',
          ],
          target: { portal: 'student', route: 's-dashboard', label: 'শিক্ষার্থী' },
        },
        {
          title: 'অভিভাবক পোর্টাল',
          steps: [
            'সংযুক্ত শিক্ষার্থীদের উপস্থিতি, পরীক্ষার উন্নতি, নোটিশ ও পেমেন্ট রিসিট সহজে পর্যবেক্ষণ করুন।',
          ],
          target: { portal: 'guardian', route: 'g-dashboard', label: 'অভিভাবক' },
        },
        {
          title: 'ডিজাইন সিস্টেম',
          steps: [
            'রঙের টোকেন, বাংলা ও ইংরেজি ফন্ট, বাটন, ফর্ম, স্কেলেটন ও ডায়ালগের নমুনা দেখুন।',
          ],
          target: { portal: 'admin', route: 'design-system', label: 'টোকেন' },
        },
      ],
    },
  ],
};

export const FeatureGuideDropdown: React.FC<{
  lang: LangCode;
  onJump: (portal: PortalRole, route: string) => void;
}> = ({ lang, onJump }) => {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('start');
  const [expandedTitle, setExpandedTitle] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  const tabs = GUIDE_DATA[lang];
  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleTabChange = (id: string) => {
    setActiveTab(id);
    const next = tabs.find((t) => t.id === id);
    setExpandedTitle(next?.items[0]?.title || null);
  };

  return (
    <div ref={ref} className="relative" data-no-bn>
      <button
        type="button"
        onClick={() => {
          setOpen((o) => {
            const nextOpen = !o;
            if (nextOpen && !expandedTitle) {
              setExpandedTitle(currentTab.items[0]?.title || null);
            }
            return nextOpen;
          });
        }}
        aria-expanded={open}
        aria-haspopup="true"
        className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border text-xs font-medium transition-surface cursor-pointer whitespace-nowrap ${
          open
            ? 'bg-[#0C272A] border-[#7BD7CA] text-[#7BD7CA]'
            : 'bg-[#0A1F22] border-[#218688]/35 text-[#B6D0C7] hover:border-[#218688] hover:text-[#F2F7F9]'
        }`}
      >
        <BookOpen className="h-3.5 w-3.5 text-[#7BD7CA] shrink-0" />
        <span className="hidden sm:inline">
          {lang === 'bn' ? 'ব্যবহারবিধি' : 'How to Use'}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div
            role="region"
            aria-label={lang === 'bn' ? 'ব্যবহার নির্দেশিকা' : 'Feature usage guide'}
            className="fixed left-3 right-3 top-[60px] sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 z-40 sm:w-[440px] rounded-lg bg-[#0A1216] border border-[#218688]/50 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#218688]/25 bg-[#0C272A]/60">
              <div>
                <h3 className="text-[13px] font-semibold text-[#F2F7F9]">
                  {lang === 'bn' ? 'ফিচার ব্যবহার নির্দেশিকা' : 'How to Use Shikhon ERP'}
                </h3>
                <p className="text-[11px] text-[#7E9F97]">
                  {lang === 'bn'
                    ? 'প্রতিটি ধাপে ক্লিক করে নির্দেশনা দেখুন বা সরাসরি খুলুন।'
                    : 'Expand any topic for quick steps or jump directly.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close guide'}
                className="h-7 w-7 rounded hover:bg-[#0A1F22] text-[#7E9F97] hover:text-[#F2F7F9] flex items-center justify-center cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-1 px-3 py-2 bg-[#0A1F22] border-b border-[#218688]/25 overflow-x-auto">
              {tabs.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`h-7 px-2.5 rounded text-xs font-medium whitespace-nowrap shrink-0 transition-surface cursor-pointer ${
                      active
                        ? 'bg-[#0C272A] text-[#7BD7CA] border border-[#218688]/55'
                        : 'text-[#B6D0C7] hover:text-[#F2F7F9] border border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Accordion Instructions List */}
            <div className="max-h-[380px] overflow-y-auto divide-y divide-[#218688]/20">
              {currentTab.items.map((item) => {
                const isExpanded = expandedTitle === item.title;
                return (
                  <div key={item.title} className="bg-[#0A1216]">
                    <button
                      type="button"
                      onClick={() => setExpandedTitle(isExpanded ? null : item.title)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[#0C272A]/70 transition-surface cursor-pointer"
                    >
                      <span
                        className={`text-[13px] font-medium ${
                          isExpanded ? 'text-[#7BD7CA]' : 'text-[#F2F7F9]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-[#7E9F97] shrink-0 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180 text-[#7BD7CA]' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="px-4 pb-3.5 pt-0.5 space-y-2.5">
                        <ol className="space-y-1.5 text-xs text-[#B6D0C7] leading-relaxed list-decimal list-inside">
                          {item.steps.map((step, i) => (
                            <li key={i}>{step}</li>
                          ))}
                        </ol>
                        {item.target && (
                          <button
                            type="button"
                            onClick={() => {
                              onJump(item.target!.portal, item.target!.route);
                              setOpen(false);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#7BD7CA] hover:text-[#3BDFDE] hover:underline cursor-pointer"
                          >
                            <span>
                              {lang === 'bn'
                                ? `${item.target.label}-এ যান`
                                : `Open ${item.target.label}`}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

import { BN_EXACT } from '@/src/i18n/bnPhrases';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export const toBanglaDigits = (input: string): string =>
  input.replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);

/* Phrase fragment replacements for prose sentences and dynamic strings */
const WORD_MAP: [RegExp, string][] = [
  [/\bSession\b/gi, 'সেশন'],
  [/\bBranch\b/gi, 'শাখা'],
  [/\bBranches\b/gi, 'শাখাসমূহ'],
  [/\bStudents\b/gi, 'শিক্ষার্থী'],
  [/\bStudent\b/gi, 'শিক্ষার্থী'],
  [/\bTeachers\b/gi, 'শিক্ষক'],
  [/\bTeacher\b/gi, 'শিক্ষক'],
  [/\bBatches\b/gi, 'ব্যাচ'],
  [/\bBatch\b/gi, 'ব্যাচ'],
  [/\bClasses\b/gi, 'ক্লাস'],
  [/\bClass\b/gi, 'ক্লাস'],
  [/\bRoom\b/gi, 'রুম'],
  [/\bOnline\b/gi, 'অনলাইন'],
  [/\bOffline\b/gi, 'অফলাইন'],
  [/\bPhysical\b/gi, 'সশরীরে'],
  [/\bHybrid\b/gi, 'হাইব্রিড'],
  [/\bLive\b/gi, 'লাইভ'],
  [/\bStream\b/gi, 'স্ট্রিম'],
  [/\bAttendance\b/gi, 'উপস্থিতি'],
  [/\bRevenue\b/gi, 'আয়'],
  [/\bTarget\b/gi, 'লক্ষ্যমাত্রা'],
  [/\bDues\b/gi, 'বকেয়া'],
  [/\bDue\b/gi, 'বকেয়া'],
  [/\bPaid\b/gi, 'পরিশোধিত'],
  [/\bOverdue\b/gi, 'মেয়াদোত্তীর্ণ'],
  [/\bPending\b/gi, 'অপেক্ষমাণ'],
  [/\bApproved\b/gi, 'অনুমোদিত'],
  [/\bPublished\b/gi, 'প্রকাশিত'],
  [/\bScheduled\b/gi, 'নির্ধারিত'],
  [/\bCompleted\b/gi, 'সম্পন্ন'],
  [/\bActive\b/gi, 'সক্রিয়'],
  [/\bRunning\b/gi, 'চলমান'],
  [/\bTotal\b/gi, 'মোট'],
  [/\bAverage\b/gi, 'গড়'],
  [/\bAvg\b/gi, 'গড়'],
  [/\bScore\b/gi, 'নম্বর'],
  [/\bMarks\b/gi, 'নম্বর'],
  [/\bRank\b/gi, 'মেধাক্রম'],
  [/\bMerit\b/gi, 'মেধা'],
  [/\bInstallment\b/gi, 'কিস্তি'],
  [/\bReceipt\b/gi, 'রিসিট'],
  [/\bPayment\b/gi, 'পেমেন্ট'],
  [/\bPayments\b/gi, 'পেমেন্ট'],
  [/\bCourse\b/gi, 'কোর্স'],
  [/\bCourses\b/gi, 'কোর্স'],
  [/\bSubject\b/gi, 'বিষয়'],
  [/\bSubjects\b/gi, 'বিষয়'],
  [/\bChapter\b/gi, 'অধ্যায়'],
  [/\bChapters\b/gi, 'অধ্যায়'],
  [/\bExam\b/gi, 'পরীক্ষা'],
  [/\bExams\b/gi, 'পরীক্ষা'],
  [/\bExamination\b/gi, 'পরীক্ষা'],
  [/\bQuestion\b/gi, 'প্রশ্ন'],
  [/\bQuestions\b/gi, 'প্রশ্ন'],
  [/\bOMR\b/g, 'ওএমআর'],
  [/\bMCQ\b/g, 'এমসিকিউ'],
  [/\bWritten\b/gi, 'লিখিত'],
  [/\bGPA\b/g, 'জিপিএ'],
  [/\bHSC\b/g, 'এইচএসসি'],
  [/\bSSC\b/g, 'এসএসসি'],
  [/\bBDT\b/g, 'টাকা'],
  [/\bPDF\b/g, 'পিডিএফ'],
  [/\bCSV\b/g, 'সিএসভি'],
  [/\bSMS\b/g, 'এসএমএস'],
  [/\bEmail\b/gi, 'ইমেইল'],
  [/\bSeats\b/gi, 'আসন'],
  [/\bSeat\b/gi, 'আসন'],
  [/\bEnrolled\b/gi, 'ভর্তিকৃত'],
  [/\bAssigned\b/gi, 'বরাদ্দকৃত'],
  [/\bSelected\b/gi, 'নির্বাচিত'],
  [/\bMonthly\b/gi, 'মাসিক'],
  [/\bWeekly\b/gi, 'সাপ্তাহিক'],
  [/\bDaily\b/gi, 'দৈনিক'],
  [/\bToday\b/gi, 'আজ'],
  [/\bYesterday\b/gi, 'গতকাল'],
  [/\bReport\b/gi, 'রিপোর্ট'],
  [/\bReports\b/gi, 'রিপোর্ট'],
  [/\bExport\b/gi, 'এক্সপোর্ট'],
  [/\bUpload\b/gi, 'আপলোড'],
  [/\bDownload\b/gi, 'ডাউনলোড'],
  [/\bPreview\b/gi, 'প্রিভিউ'],
  [/\bDetails\b/gi, 'বিস্তারিত'],
  [/\bSettings\b/gi, 'সেটিংস'],
  [/\bProfile\b/gi, 'প্রোফাইল'],
  [/\bNotice\b/gi, 'নোটিশ'],
  [/\bNotices\b/gi, 'নোটিশ'],
  [/\bGuardian\b/gi, 'অভিভাবক'],
  [/\bGuardians\b/gi, 'অভিভাবক'],
  [/\bCollege\b/gi, 'কলেজ'],
  [/\bUniversity\b/gi, 'বিশ্ববিদ্যালয়'],
  [/\bFaculty\b/gi, 'শিক্ষক'],
  [/\bManager\b/gi, 'ব্যবস্থাপক'],
  [/\bPages\b/gi, 'পৃষ্ঠা'],
  [/\bPage\b/gi, 'পৃষ্ঠা'],
  [/\bRooms\b/gi, 'রুম'],
  [/\bSheets\b/gi, 'শিট'],
  [/\bSheet\b/gi, 'শিট'],
  [/\bScripts\b/gi, 'খাতা'],
  [/\bScript\b/gi, 'খাতা'],
  [/\bMinutes\b/gi, 'মিনিট'],
  [/\bMin\b/gi, 'মিনিট'],
  [/\bHrs\b/gi, 'ঘণ্টা'],
  [/\bHours\b/gi, 'ঘণ্টা'],
  [/\bRegistered\b/gi, 'নিবন্ধিত'],
  [/\bAppeared\b/gi, 'অংশগ্রহণ'],
  [/\bUsed\b/gi, 'ব্যবহৃত'],
  [/\bUpdated\b/gi, 'হালনাগাদ'],
  [/\bCenters\b/gi, 'শাখা'],
  [/\bLakh\b/gi, 'লক্ষ'],
  [/\bAM\b/g, 'এএম'],
  [/\bPM\b/g, 'পিএম'],
  [/\bDec\b/g, 'ডিসে'],
  [/\bNov\b/g, 'নভে'],
  [/\bOct\b/g, 'অক্টো'],
  [/\bSep\b/g, 'সেপ্টে'],
  [/\bAug\b/g, 'আগস্ট'],
  [/\bJul\b/g, 'জুলাই'],
  [/\bJan\b/g, 'জানু'],
  [/\bFeb\b/g, 'ফেব্রু'],
  [/\bMar\b/g, 'মার্চ'],
  [/\bSat\b/g, 'শনি'],
  [/\bSun\b/g, 'রবি'],
  [/\bMon\b/g, 'সোম'],
  [/\bTue\b/g, 'মঙ্গল'],
  [/\bWed\b/g, 'বুধ'],
  [/\bThu\b/g, 'বৃহঃ'],
  [/\bFri\b/g, 'শুক্র'],
  [/\bof\b/gi, 'এর'],
  [/\band\b/gi, 'ও'],
  [/\bwith\b/gi, 'সহ'],
  [/\bfor\b/gi, 'জন্য'],
  [/\bago\b/gi, 'আগে'],
  [/\bweeks?\b/gi, 'সপ্তাহ'],
  [/\bdays?\b/gi, 'দিন'],
  [/\bhrs?\b/gi, 'ঘণ্টা'],
  [/\bhr\b/gi, 'ঘণ্টা'],
  [/\bto\b/gi, 'পর্যন্ত'],
];

const shouldSkipToken = (str: string): boolean => {
  const t = str.trim();
  if (!t) return true;
  // Pure hex color or CSS variable
  if (/^#[0-9A-Fa-f]{3,8}$/.test(t)) return true;
  if (/^--[a-z0-9-]+$/i.test(t)) return true;
  // Email addresses or file names with extension
  if (/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(t)) return true;
  if (/^[A-Z0-9_]+\.(tiff|tif|pdf|csv|xlsx|jpg|png)$/i.test(t)) return true;
  // Roll / receipt / exam codes like ENG-26-1042, MR-26-8842, PHY-MT-08
  if (/^[A-Z]{2,6}-\d{2,4}(-[A-Z0-9]+)?$/i.test(t)) return true;
  // Keyboard shortcut symbol
  if (t === '⌘K' || t === 'Ctrl+K' || t === '·' || t === '/' || t === '—' || t === '–') return true;
  return false;
};

const translateSegment = (raw: string): string => {
  const trimmed = raw.trim();
  if (!trimmed || shouldSkipToken(trimmed)) return raw;

  const exact = BN_EXACT[trimmed];
  if (exact) return raw.replace(trimmed, exact);

  // Dynamic structured patterns
  let out: string | null = null;
  let m: RegExpMatchArray | null;

  if ((m = trimmed.match(/^Showing\s+(\d+)[–-](\d+)\s+of\s+(\d+)$/i))) {
    out = `${toBanglaDigits(m[3])} টির মধ্যে ${toBanglaDigits(m[1])}–${toBanglaDigits(m[2])} দেখানো হচ্ছে`;
  } else if ((m = trimmed.match(/^(\d+)\s+selected$/i))) {
    out = `${toBanglaDigits(m[1])}টি নির্বাচিত`;
  } else if ((m = trimmed.match(/^(\d+)\s+records$/i))) {
    out = `${toBanglaDigits(m[1])}টি রেকর্ড`;
  } else if ((m = trimmed.match(/^Question\s+(\d+)\s+of\s+(\d+)$/i))) {
    out = `প্রশ্ন ${toBanglaDigits(m[1])} / ${toBanglaDigits(m[2])}`;
  } else if ((m = trimmed.match(/^Page\s+(\d+)\s*\/\s*(\d+)$/i))) {
    out = `পৃষ্ঠা ${toBanglaDigits(m[1])} / ${toBanglaDigits(m[2])}`;
  } else if ((m = trimmed.match(/^Installment\s+(\d+)\s+of\s+(\d+)$/i))) {
    out = `কিস্তি ${toBanglaDigits(m[1])} / ${toBanglaDigits(m[2])}`;
  } else if ((m = trimmed.match(/^Switch to\s+(.+)\s+Portal$/i))) {
    const role = BN_EXACT[m[1]] || m[1];
    out = `${role} পোর্টালে যান`;
  } else if ((m = trimmed.match(/^Welcome back,\s*(.+)$/i))) {
    const name = BN_EXACT[m[1]] || m[1];
    out = `স্বাগতম, ${name}`;
  } else if ((m = trimmed.match(/^Welcome,\s*(.+)$/i))) {
    const name = BN_EXACT[m[1]] || m[1];
    out = `স্বাগতম, ${name}`;
  } else if ((m = trimmed.match(/^(\d+)\s+active enrolled$/i))) {
    out = `${toBanglaDigits(m[1])} জন সক্রিয় শিক্ষার্থী`;
  } else if ((m = trimmed.match(/^(\d+)\s+faculty assigned$/i))) {
    out = `${toBanglaDigits(m[1])} জন শিক্ষক নিয়োজিত`;
  } else if ((m = trimmed.match(/^(\d+)\s+classes today$/i))) {
    out = `আজ ${toBanglaDigits(m[1])}টি ক্লাস`;
  } else if ((m = trimmed.match(/^(\d+)\s+recent$/i))) {
    out = `${toBanglaDigits(m[1])}টি সাম্প্রতিক`;
  } else if ((m = trimmed.match(/^(\d+)\s+centers$/i))) {
    out = `${toBanglaDigits(m[1])}টি শাখা`;
  } else if ((m = trimmed.match(/^(\d+)\s+dues$/i))) {
    out = `${toBanglaDigits(m[1])}টি বকেয়া`;
  } else if ((m = trimmed.match(/^(\d+)\s+live$/i))) {
    out = `${toBanglaDigits(m[1])}টি লাইভ`;
  } else if ((m = trimmed.match(/^(\d+)\s+max seats$/i))) {
    out = `সর্বোচ্চ ${toBanglaDigits(m[1])} আসন`;
  } else if ((m = trimmed.match(/^(\d+)%\s*conf\.$/i))) {
    out = `${toBanglaDigits(m[1])}% নিশ্চিততা`;
  } else if ((m = trimmed.match(/^(\d+)\s+chars\s*·\s*(\d+)\s+SMS\s+segments?$/i))) {
    out = `${toBanglaDigits(m[1])} অক্ষর · ${toBanglaDigits(m[2])}টি এসএমএস`;
  } else if ((m = trimmed.match(/^Receipt No\.\s*(.+)$/i))) {
    out = `রিসিট নং ${m[1]}`;
  } else if ((m = trimmed.match(/^Assign Faculty\s*—\s*(.+)$/i))) {
    const b = BN_EXACT[m[1]] || m[1];
    out = `শিক্ষক নির্ধারণ — ${b}`;
  } else if ((m = trimmed.match(/^Switched to\s+(\w+)\s+Portal$/i))) {
    const r = BN_EXACT[m[1]] || m[1];
    out = `${r} পোর্টালে স্থানান্তরিত`;
  } else if ((m = trimmed.match(/^([A-Za-z ]+):\s*$/))) {
    const label = BN_EXACT[m[1].trim()];
    if (label) out = `${label}:`;
  } else if (/^[\d\s৳.,+%−–—:/()\-]+$/.test(trimmed)) {
    // Pure formatted numbers / BDT / dates / times / ratios
    out = toBanglaDigits(trimmed);
  }

  if (out !== null) {
    return raw.replace(trimmed, out);
  }

  // Fallback word/term replacement inside mixed phrases (only if Latin letters present)
  if (/[A-Za-z]/.test(trimmed)) {
    let next = trimmed;
    for (const [re, bn] of WORD_MAP) {
      next = next.replace(re, bn);
    }
    next = toBanglaDigits(next);
    if (next !== trimmed) return raw.replace(trimmed, next);
  }

  return raw;
};

export const translateTextToBangla = (raw: string): string => {
  if (!raw || !raw.trim()) return raw;
  const trimmed = raw.trim();
  if (shouldSkipToken(trimmed)) return raw;

  // Try exact full-string match first
  if (BN_EXACT[trimmed]) {
    return raw.replace(trimmed, BN_EXACT[trimmed]);
  }

  // Try splitting compound metadata separated by middle dot `·`
  if (trimmed.includes(' · ')) {
    const parts = trimmed.split(' · ').map((p) => translateSegment(p));
    return raw.replace(trimmed, parts.join(' · '));
  }

  return translateSegment(raw);
};

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA']);
const ATTRS = ['placeholder', 'title', 'aria-label'] as const;

let isApplying = false;

export const translateDomSubtree = (root: Node): void => {
  if (isApplying) return;
  isApplying = true;
  try {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let node: Node | null = walker.currentNode;

    while (node) {
      if (node.nodeType === Node.TEXT_NODE) {
        const parent = node.parentElement;
        if (parent && !SKIP_TAGS.has(parent.tagName) && !parent.hasAttribute('data-no-bn')) {
          const val = node.nodeValue;
          if (val && val.trim() && /[A-Za-z0-9]/.test(val)) {
            const next = translateTextToBangla(val);
            if (next !== val) {
              node.nodeValue = next;
            }
          }
        }
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as Element;
        if (!SKIP_TAGS.has(el.tagName) && !el.hasAttribute('data-no-bn')) {
          for (const attr of ATTRS) {
            const val = el.getAttribute(attr);
            if (val && /[A-Za-z0-9]/.test(val)) {
              const next = translateTextToBangla(val);
              if (next !== val) {
                el.setAttribute(attr, next);
              }
            }
          }
        }
      }
      node = walker.nextNode();
    }
  } finally {
    isApplying = false;
  }
};

export const startBanglaObserver = (): (() => void) => {
  translateDomSubtree(document.body);

  let rafId = 0;
  const pendingNodes = new Set<Node>();

  const flush = () => {
    rafId = 0;
    if (isApplying) return;
    const batch = Array.from(pendingNodes);
    pendingNodes.clear();
    for (const n of batch) {
      if (n.isConnected) {
        translateDomSubtree(n);
      }
    }
  };

  const observer = new MutationObserver((mutations) => {
    if (isApplying) return;
    for (const m of mutations) {
      if (m.type === 'characterData' && m.target) {
        pendingNodes.add(m.target);
      } else if (m.type === 'childList') {
        m.addedNodes.forEach((n) => pendingNodes.add(n));
      } else if (m.type === 'attributes' && m.target) {
        pendingNodes.add(m.target);
      }
    }
    if (pendingNodes.size > 0 && !rafId) {
      rafId = window.requestAnimationFrame(flush);
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...ATTRS],
  });

  return () => {
    observer.disconnect();
    if (rafId) window.cancelAnimationFrame(rafId);
  };
};

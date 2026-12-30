export type PortalRole = 'admin' | 'teacher' | 'student' | 'guardian';
export type LangCode = 'en' | 'bn';

export type AdminRoute =
  | 'overview'
  | 'branches'
  | 'admissions'
  | 'students'
  | 'universities'
  | 'academics'
  | 'classes'
  | 'attendance'
  | 'exams'
  | 'finance'
  | 'teachers'
  | 'communication'
  | 'reports'
  | 'settings'
  | 'design-system';

export type TeacherRoute =
  | 't-dashboard'
  | 't-batches'
  | 't-students'
  | 't-timetable'
  | 't-attendance'
  | 't-materials'
  | 't-assignments'
  | 't-qbank'
  | 't-evaluations'
  | 't-monitoring'
  | 't-performance'
  | 't-notices'
  | 't-profile';

export type StudentRoute =
  | 's-dashboard'
  | 's-courses'
  | 's-routine'
  | 's-online-classes'
  | 's-materials'
  | 's-assignments'
  | 's-exams'
  | 's-results'
  | 's-merit'
  | 's-payments'
  | 's-notices'
  | 's-profile';

export type GuardianRoute =
  | 'g-dashboard'
  | 'g-profile'
  | 'g-attendance'
  | 'g-exams'
  | 'g-routine'
  | 'g-payments'
  | 'g-notices'
  | 'g-contact';

export type StatusTone = 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'accent';

export interface Branch {
  id: string;
  name: string;
  nameBn: string;
  area: string;
  city: string;
  manager: string;
  phone: string;
  address: string;
  students: number;
  capacity: number;
  activeBatches: number;
  teachers: number;
  classrooms: number;
  monthlyRevenue: number;
  monthlyTarget: number;
  outstandingFees: number;
  attendanceRate: number;
  status: 'Active' | 'Expanding';
}

export interface StudentRecord {
  id: string;
  roll: string;
  name: string;
  nameBn: string;
  branchId: string;
  branchName: string;
  course: string;
  batch: string;
  mode: 'Physical' | 'Online' | 'Hybrid';
  phone: string;
  guardianName: string;
  guardianPhone: string;
  sscGpa: number;
  hscGpa: number;
  hscGroup: 'Science' | 'Humanities' | 'Business';
  college: string;
  attendanceRate: number;
  avgExamScore: number;
  meritRank: number;
  totalFee: number;
  paidFee: number;
  dueFee: number;
  enrolledDate: string;
  status: 'Active' | 'On Hold' | 'Completed' | 'Due Overdue';
  avatar?: string;
}

export interface AdmissionApplication {
  id: string;
  applicantName: string;
  phone: string;
  branchName: string;
  course: string;
  hscGpa: number;
  sscGpa: number;
  college: string;
  appliedDate: string;
  source: 'Walk-in' | 'Website' | 'Referral' | 'Seminar';
  stage: 'Enquiry' | 'Applied' | 'Verification' | 'Approved' | 'Enrolled' | 'Rejected';
  feeQuoted: number;
  documentsVerified: boolean;
}

export interface UniversityTarget {
  id: string;
  code: string;
  name: string;
  nameBn: string;
  session: string;
  city: string;
  units: {
    unit: string;
    faculty: string;
    seats: number;
    minSscGpa: number;
    minHscGpa: number;
    minTotalGpa: number;
    subjectsRequired: string;
    pattern: string;
    examDate: string;
    deadline: string;
  }[];
}

export interface CourseItem {
  id: string;
  name: string;
  code: string;
  category: string;
  duration: string;
  totalFee: number;
  enrolled: number;
  batches: number;
  subjects: string[];
  mode: 'Hybrid' | 'Physical' | 'Online';
}

export interface BatchItem {
  id: string;
  code: string;
  name: string;
  course: string;
  branch: string;
  mode: 'Physical' | 'Online' | 'Hybrid';
  room: string;
  schedule: string;
  teacher: string;
  students: number;
  capacity: number;
  status: 'Running' | 'Starting Soon' | 'Completed';
}

export interface ClassSession {
  id: string;
  day: string;
  date: string;
  time: string;
  endTime: string;
  subject: string;
  topic: string;
  batch: string;
  branch: string;
  mode: 'Physical' | 'Online' | 'Hybrid';
  roomOrLink: string;
  teacher: string;
  status: 'Scheduled' | 'Live Now' | 'Completed' | 'Rescheduled';
}

export interface ExamItem {
  id: string;
  code: string;
  title: string;
  course: string;
  subject: string;
  type: 'Online MCQ' | 'Physical MCQ' | 'OMR' | 'Written';
  date: string;
  time: string;
  durationMin: number;
  totalMarks: number;
  negativeMark: number;
  questions: number;
  branches: string[];
  registered: number;
  appeared: number;
  status: 'Upcoming' | 'Live' | 'Evaluating' | 'Published';
  avgScore?: number;
}

export interface QuestionItem {
  id: string;
  code: string;
  subject: string;
  chapter: string;
  topic: string;
  unitTag: string;
  type: 'MCQ' | 'Written';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  marks: number;
  prompt: string;
  image?: string;
  options?: string[];
  correctIndex?: number;
  explanation?: string;
  usedCount: number;
}

export interface OmrScanRecord {
  id: string;
  fileName: string;
  examTitle: string;
  detectedRoll: string;
  studentName: string;
  branch: string;
  confidence: number;
  status: 'Processed' | 'Needs Review' | 'Approved' | 'Rejected';
  uploadedAt: string;
  answers: { q: number; detected: string; key: string; confidence: number }[];
}

export interface WrittenScript {
  id: string;
  examTitle: string;
  roll: string;
  studentName: string;
  branch: string;
  evaluator: string;
  submittedAt: string;
  totalMarks: number;
  scoredMarks: number | null;
  status: 'Pending' | 'In Review' | 'Approved';
  pages: number;
  sections: {
    id: string;
    label: string;
    maxMarks: number;
    score: number | null;
    comment: string;
  }[];
}

export interface InvoiceRecord {
  id: string;
  receiptNo: string;
  studentName: string;
  roll: string;
  branch: string;
  course: string;
  installment: string;
  amount: number;
  paidAmount: number;
  method: 'bKash' | 'Nagad' | 'Bank' | 'Cash' | 'Card';
  date: string;
  dueDate: string;
  status: 'Paid' | 'Partial' | 'Overdue' | 'Refunded';
}

export interface TeacherRecord {
  id: string;
  empId: string;
  name: string;
  subject: string;
  designation: string;
  education: string;
  branches: string[];
  phone: string;
  email: string;
  batches: number;
  weeklyHours: number;
  attendanceRate: number;
  monthlySalary: number;
  status: 'Active' | 'On Leave';
  avatar?: string;
}

export interface NoticeRecord {
  id: string;
  title: string;
  channel: 'In-App' | 'SMS' | 'Email' | 'All';
  audience: string;
  branch: string;
  date: string;
  sentCount: number;
  readRate: number;
  status: 'Sent' | 'Scheduled' | 'Draft';
  body: string;
}

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone: StatusTone;
}

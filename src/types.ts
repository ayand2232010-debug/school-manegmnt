export type UserRole = 
  | 'Super Admin'
  | 'School Admin'
  | 'Principal'
  | 'Teacher'
  | 'Student'
  | 'Parent'
  | 'Accountant'
  | 'Librarian';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  phone?: string;
  department?: string;
  status: 'Active' | 'Inactive';
}

export interface Student {
  id: string;
  rollNumber: string;
  admissionNo: string;
  firstName: string;
  lastName: string;
  email: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  classId: string;
  className: string;
  section: string;
  bloodGroup: string;
  photoUrl: string;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  address: string;
  admissionDate: string;
  medicalInfo?: string;
  documents?: { name: string; url: string; date: string }[];
  status: 'Active' | 'Promoted' | 'Graduated' | 'Transferred';
}

export interface Teacher {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  qualification: string;
  experienceYears: number;
  designation: string;
  subjectsAssigned: string[];
  classTeacherOf?: string;
  basicSalary: number;
  joinDate: string;
  photoUrl: string;
  address: string;
  status: 'Active' | 'On Leave' | 'Resigned';
}

export interface ClassRoom {
  id: string;
  name: string;
  section: string;
  capacity: number;
  roomNumber: string;
  classTeacherId?: string;
  classTeacherName?: string;
  totalStudents: number;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  classId: string;
  className: string;
  teacherId?: string;
  teacherName?: string;
  weeklyHours: number;
}

export interface TimetableSlot {
  id: string;
  classId: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  period: number; // 1 to 8
  startTime: string;
  endTime: string;
  subjectName: string;
  teacherName: string;
  roomNumber: string;
}

export interface StudentAttendance {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  classId: string;
  className: string;
  section: string;
  date: string;
  status: 'Present' | 'Absent' | 'Late' | 'Half-day';
  remarks?: string;
}

export interface TeacherAttendance {
  id: string;
  teacherId: string;
  teacherName: string;
  date: string;
  status: 'Present' | 'Absent' | 'On Leave' | 'Half-day';
  checkIn?: string;
  checkOut?: string;
}

export interface FeeStructure {
  id: string;
  name: string;
  classId: string;
  className: string;
  tuitionFee: number;
  admissionFee: number;
  transportFee: number;
  labFee: number;
  libraryFee: number;
  otherFee: number;
  totalAmount: number;
  frequency: 'Monthly' | 'Quarterly' | 'Annual';
  dueDate: string;
}

export interface FeePayment {
  id: string;
  receiptNo: string;
  studentId: string;
  studentName: string;
  className: string;
  amountPaid: number;
  fineAmount: number;
  discountAmount: number;
  netPaid: number;
  paymentMode: 'Online Payment' | 'Cash' | 'Cheque' | 'Bank Transfer';
  transactionId?: string;
  paymentDate: string;
  feeType: string;
  status: 'Paid' | 'Partial' | 'Pending';
  remarks?: string;
}

export interface Exam {
  id: string;
  name: string; // e.g., Mid-Term Exam 2026
  examType: 'Unit Test' | 'Mid-Term' | 'Final Exam';
  classId: string;
  className: string;
  startDate: string;
  endDate: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed' | 'Results Published';
}

export interface ExamMark {
  id: string;
  examId: string;
  examName: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  classId: string;
  subjectId: string;
  subjectName: string;
  maxMarks: number;
  obtainedMarks: number;
  grade: string;
  remarks?: string;
}

export interface ResultCard {
  studentId: string;
  studentName: string;
  rollNumber: string;
  className: string;
  section: string;
  examName: string;
  academicYear: string;
  subjects: {
    subjectName: string;
    maxMarks: number;
    obtainedMarks: number;
    grade: string;
  }[];
  totalMaxMarks: number;
  totalObtainedMarks: number;
  percentage: number;
  gpa: number;
  rank: number;
  attendancePercentage: number;
  overallGrade: string;
  teacherRemarks: string;
  principalRemarks: string;
}

export interface Homework {
  id: string;
  title: string;
  description: string;
  classId: string;
  className: string;
  subjectName: string;
  teacherId: string;
  teacherName: string;
  assignedDate: string;
  dueDate: string;
  attachmentUrl?: string;
  totalSubmissions: number;
}

export interface HomeworkSubmission {
  id: string;
  homeworkId: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  submittedAt: string;
  fileUrl?: string;
  content: string;
  status: 'Submitted' | 'Late' | 'Evaluated';
  marksObtained?: number;
  teacherRemarks?: string;
}

export interface LibraryBook {
  id: string;
  isbn: string;
  title: string;
  author: string;
  category: string;
  publisher: string;
  totalCopies: number;
  availableCopies: number;
  rackNumber: string;
  price: number;
}

export interface BookIssueRecord {
  id: string;
  bookId: string;
  bookTitle: string;
  isbn: string;
  borrowerId: string;
  borrowerName: string;
  borrowerRole: 'Student' | 'Teacher';
  issueDate: string;
  dueDate: string;
  returnDate?: string;
  fineAmount: number;
  status: 'Issued' | 'Returned' | 'Overdue';
}

export interface TransportVehicle {
  id: string;
  vehicleNo: string;
  model: string;
  capacity: number;
  driverName: string;
  driverPhone: string;
  licenseNo: string;
  status: 'Active' | 'Maintenance';
}

export interface TransportRoute {
  id: string;
  routeName: string;
  vehicleNo: string;
  driverName: string;
  startPoint: string;
  endPoint: string;
  stops: { name: string; pickupTime: string; fee: number }[];
  monthlyFee: number;
  assignedStudentsCount: number;
}

export interface HostelRoom {
  id: string;
  blockName: string;
  roomNumber: string;
  roomType: 'Single' | 'Double' | 'Triple' | 'Dormitory';
  capacity: number;
  occupied: number;
  costPerTerm: number;
  wardenName: string;
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  role: string;
  monthYear: string; // e.g. "August 2026"
  basicSalary: number;
  hra: number; // House Rent Allowance
  transportAllowance: number;
  bonus: number;
  taxDeduction: number;
  pfDeduction: number; // Provident Fund
  otherDeductions: number;
  netPayable: number;
  paymentStatus: 'Paid' | 'Processing' | 'On Hold';
  paymentDate?: string;
}

export interface InventoryItem {
  id: string;
  itemName: string;
  category: 'Asset' | 'Stationery' | 'Lab Equipment' | 'Electronics' | 'Furniture';
  quantity: number;
  unit: string;
  unitPrice: number;
  supplierName: string;
  lowStockThreshold: number;
  lastRestockedDate: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  content: string;
  authorName: string;
  targetRole: 'All' | 'Teachers' | 'Students' | 'Parents' | 'Staff';
  date: string;
  isImportant?: boolean;
  category: 'Academic' | 'Sports' | 'Administrative' | 'Event' | 'Holiday' | 'Exam' | 'Fee' | 'General';
  isPinned?: boolean;
}

export type Notice = NoticeItem;

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  feeType: string;
  amountDue: number;
  amountPaid: number;
  discount: number;
  fine: number;
  balance: number;
  dueDate: string;
  paidDate?: string;
  status: 'Paid' | 'Partial' | 'Pending';
  paymentMethod: string;
  receiptNo: string;
}

export interface BookItem {
  id: string;
  isbn: string;
  title: string;
  author: string;
  category: string;
  totalCopies: number;
  availableCopies: number;
  rackNumber: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'warning' | 'success' | 'alert';
}

export interface ClientSchool {
  id: string;
  name: string;
  code: string;
  domain: string;
  adminName: string;
  adminEmail: string;
  adminPassword: string;
  plan: 'Enterprise Tier' | 'Premium Tier' | 'Starter Tier';
  monthlyFee: number;
  studentQuota: number;
  enrolledStudents: number;
  status: 'Active' | 'Suspended' | 'Pending';
  joinedDate: string;
  expiryDate: string;
  location: string;
}

export interface SchoolProfile {
  name: string;
  tagline: string;
  code: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  principalName: string;
  academicSession: string;
  logoUrl: string;
  affiliatedBoard: string;
  country?: string;
  currencySymbol?: string;
  currencyCode?: string;
}

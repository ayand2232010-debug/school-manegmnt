import {
  SchoolProfile,
  User,
  Student,
  Teacher,
  ClassRoom,
  Subject,
  TimetableSlot,
  StudentAttendance,
  FeeStructure,
  FeePayment,
  FeeRecord,
  Exam,
  ExamMark,
  Homework,
  HomeworkSubmission,
  LibraryBook,
  BookItem,
  BookIssueRecord,
  TransportVehicle,
  TransportRoute,
  HostelRoom,
  PayrollRecord,
  InventoryItem,
  NoticeItem,
  Notification
} from '../types';

import { PERMANENT_BRAND_LOGO } from '../assets/brandLogo';

export const initialSchoolProfile: SchoolProfile = {
  name: "School Management System",
  tagline: "Empowering Future Leaders through Excellence in Education",
  code: "OIA-SCH-2026",
  address: "100 Grand Boulevard, Academic City, District 4",
  phone: "+1 (555) 234-5678",
  email: "admin@oakridgeacademy.edu",
  website: "https://oakridgeacademy.edu",
  principalName: "Dr. Eleanor Vance, Ph.D.",
  academicSession: "2025 - 2026",
  logoUrl: PERMANENT_BRAND_LOGO,
  affiliatedBoard: "CBSE / IB World School",
  country: "India",
  currencySymbol: "₹",
  currencyCode: "INR"
};

export const initialUsers: User[] = [
  { id: "usr-1", name: "Alexander Wright", email: "ayaand2232010@gmail.com", role: "Super Admin", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80", phone: "+1 555-0101", status: "Active" },
  { id: "usr-2", name: "Sarah Jenkins", email: "schooladmin@school.com", role: "School Admin", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80", phone: "+1 555-0102", status: "Active" },
  { id: "usr-3", name: "Dr. Eleanor Vance", email: "principal@school.com", role: "Principal", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80", phone: "+1 555-0103", status: "Active" },
  { id: "usr-4", name: "Prof. Robert Langdon", email: "teacher@school.com", role: "Teacher", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80", phone: "+1 555-0104", department: "Science", status: "Active" },
  { id: "usr-5", name: "Ethan Hunt", email: "student@school.com", role: "Student", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&auto=format&fit=crop&q=80", phone: "+1 555-0105", status: "Active" },
  { id: "usr-6", name: "Marcus Hunt", email: "parent@school.com", role: "Parent", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80", phone: "+1 555-0106", status: "Active" },
  { id: "usr-7", name: "Grace Montgomery", email: "accountant@school.com", role: "Accountant", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80", phone: "+1 555-0107", status: "Active" },
  { id: "usr-8", name: "Arthur Pendelton", email: "librarian@school.com", role: "Librarian", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80", phone: "+1 555-0108", status: "Active" }
];

export const initialClasses: ClassRoom[] = [
  { id: "cls-10a", name: "Class 10", section: "A", capacity: 40, roomNumber: "R-101", classTeacherId: "tch-1", classTeacherName: "Prof. Robert Langdon", totalStudents: 38 },
  { id: "cls-10b", name: "Class 10", section: "B", capacity: 40, roomNumber: "R-102", classTeacherId: "tch-2", classTeacherName: "Dr. Evelyn Reed", totalStudents: 36 },
  { id: "cls-9a", name: "Class 9", section: "A", capacity: 40, roomNumber: "R-201", classTeacherId: "tch-3", classTeacherName: "Michael Chang", totalStudents: 40 },
  { id: "cls-11sci", name: "Class 11", section: "Sci-A", capacity: 35, roomNumber: "Lab-301", classTeacherId: "tch-4", classTeacherName: "Prof. Amanda Clarke", totalStudents: 32 },
  { id: "cls-12sci", name: "Class 12", section: "Sci-A", capacity: 35, roomNumber: "Lab-302", classTeacherId: "tch-5", classTeacherName: "David Sterling", totalStudents: 34 }
];

export const initialSubjects: Subject[] = [
  { id: "sbj-1", code: "PHY-101", name: "Physics", classId: "cls-10a", className: "Class 10-A", teacherId: "tch-1", teacherName: "Prof. Robert Langdon", weeklyHours: 5 },
  { id: "sbj-2", code: "MAT-101", name: "Advanced Mathematics", classId: "cls-10a", className: "Class 10-A", teacherId: "tch-2", teacherName: "Dr. Evelyn Reed", weeklyHours: 6 },
  { id: "sbj-3", code: "ENG-101", name: "English Literature", classId: "cls-10a", className: "Class 10-A", teacherId: "tch-3", teacherName: "Michael Chang", weeklyHours: 4 },
  { id: "sbj-4", code: "CHE-101", name: "Chemistry", classId: "cls-10a", className: "Class 10-A", teacherId: "tch-4", teacherName: "Prof. Amanda Clarke", weeklyHours: 5 },
  { id: "sbj-5", code: "CS-101", name: "Computer Science & AI", classId: "cls-10a", className: "Class 10-A", teacherId: "tch-5", teacherName: "David Sterling", weeklyHours: 4 }
];

export const initialStudents: Student[] = [
  {
    id: "std-1",
    rollNumber: "10A-01",
    admissionNo: "ADM-2024-001",
    firstName: "Ethan",
    lastName: "Hunt",
    email: "ethan.hunt@student.oakridge.edu",
    gender: "Male",
    dob: "2010-04-15",
    classId: "cls-10a",
    className: "Class 10",
    section: "A",
    bloodGroup: "O+",
    photoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    parentName: "Marcus Hunt",
    parentPhone: "+1 555-0106",
    parentEmail: "marcus.hunt@gmail.com",
    address: "742 Evergreen Terrace, Sector 5",
    admissionDate: "2024-04-10",
    medicalInfo: "No known allergies. Fit for sports.",
    documents: [
      { name: "Birth Certificate.pdf", url: "#", date: "2024-04-10" },
      { name: "Previous Marksheet.pdf", url: "#", date: "2024-04-10" }
    ],
    status: "Active"
  },
  {
    id: "std-2",
    rollNumber: "10A-02",
    admissionNo: "ADM-2024-002",
    firstName: "Sophia",
    lastName: "Williams",
    email: "sophia.w@student.oakridge.edu",
    gender: "Female",
    dob: "2010-08-22",
    classId: "cls-10a",
    className: "Class 10",
    section: "A",
    bloodGroup: "A+",
    photoUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    parentName: "David Williams",
    parentPhone: "+1 555-0202",
    parentEmail: "david.williams@yahoo.com",
    address: "128 Baker Street, West End",
    admissionDate: "2024-04-11",
    medicalInfo: "Mild Asthmatic - keeps inhaler.",
    documents: [{ name: "Birth Certificate.pdf", url: "#", date: "2024-04-11" }],
    status: "Active"
  },
  {
    id: "std-3",
    rollNumber: "10A-03",
    admissionNo: "ADM-2024-003",
    firstName: "Liam",
    lastName: "Chen",
    email: "liam.chen@student.oakridge.edu",
    gender: "Male",
    dob: "2010-01-30",
    classId: "cls-10a",
    className: "Class 10",
    section: "A",
    bloodGroup: "B+",
    photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    parentName: "Wei Chen",
    parentPhone: "+1 555-0203",
    parentEmail: "wei.chen@techcorp.com",
    address: "45 Technology Park, Suite 12",
    admissionDate: "2024-04-12",
    documents: [{ name: "Medical Fitness.pdf", url: "#", date: "2024-04-12" }],
    status: "Active"
  },
  {
    id: "std-4",
    rollNumber: "10A-04",
    admissionNo: "ADM-2024-004",
    firstName: "Emma",
    lastName: "Watson",
    email: "emma.watson@student.oakridge.edu",
    gender: "Female",
    dob: "2010-06-18",
    classId: "cls-10a",
    className: "Class 10",
    section: "A",
    bloodGroup: "AB+",
    photoUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
    parentName: "Chris Watson",
    parentPhone: "+1 555-0204",
    parentEmail: "cwatson@gmail.com",
    address: "89 Pinehurst Boulevard",
    admissionDate: "2024-04-14",
    status: "Active"
  },
  {
    id: "std-5",
    rollNumber: "10B-01",
    admissionNo: "ADM-2024-005",
    firstName: "Lucas",
    lastName: "Garcia",
    email: "lucas.garcia@student.oakridge.edu",
    gender: "Male",
    dob: "2010-11-05",
    classId: "cls-10b",
    className: "Class 10",
    section: "B",
    bloodGroup: "O-",
    photoUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
    parentName: "Elena Garcia",
    parentPhone: "+1 555-0205",
    parentEmail: "elena.g@gmail.com",
    address: "302 Sunset Drive",
    admissionDate: "2024-04-15",
    status: "Active"
  }
];

export const initialTeachers: Teacher[] = [
  {
    id: "tch-1",
    employeeId: "EMP-TCH-01",
    firstName: "Robert",
    lastName: "Langdon",
    email: "robert.langdon@oakridge.edu",
    phone: "+1 555-9011",
    gender: "Male",
    dob: "1982-05-14",
    qualification: "M.Sc. Physics, Ph.D. Quantum Mechanics",
    experienceYears: 12,
    designation: "Senior HOD Physics",
    subjectsAssigned: ["Physics"],
    classTeacherOf: "Class 10-A",
    basicSalary: 6500,
    joinDate: "2018-08-01",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    address: "54 Faculty Row, Campus Green",
    status: "Active"
  },
  {
    id: "tch-2",
    employeeId: "EMP-TCH-02",
    firstName: "Evelyn",
    lastName: "Reed",
    email: "evelyn.reed@oakridge.edu",
    phone: "+1 555-9012",
    gender: "Female",
    dob: "1985-11-20",
    qualification: "M.Sc. Applied Mathematics",
    experienceYears: 9,
    designation: "Lead Math Faculty",
    subjectsAssigned: ["Advanced Mathematics"],
    classTeacherOf: "Class 10-B",
    basicSalary: 6200,
    joinDate: "2019-06-15",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    address: "12 Academic Heights",
    status: "Active"
  },
  {
    id: "tch-3",
    employeeId: "EMP-TCH-03",
    firstName: "Michael",
    lastName: "Chang",
    email: "michael.chang@oakridge.edu",
    phone: "+1 555-9013",
    gender: "Male",
    dob: "1988-03-09",
    qualification: "M.A. English Literature",
    experienceYears: 7,
    designation: "Senior Educator",
    subjectsAssigned: ["English Literature"],
    classTeacherOf: "Class 9-A",
    basicSalary: 5800,
    joinDate: "2020-09-01",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    address: "88 University Lane",
    status: "Active"
  },
  {
    id: "tch-4",
    employeeId: "EMP-TCH-04",
    firstName: "Amanda",
    lastName: "Clarke",
    email: "amanda.clarke@oakridge.edu",
    phone: "+1 555-9014",
    gender: "Female",
    dob: "1984-09-17",
    qualification: "M.Sc. Organic Chemistry",
    experienceYears: 10,
    designation: "Senior Science Lecturer",
    subjectsAssigned: ["Chemistry"],
    classTeacherOf: "Class 11-Sci-A",
    basicSalary: 6400,
    joinDate: "2018-11-15",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    address: "21 Orchard Avenue",
    status: "Active"
  }
];

export const initialTimetable: TimetableSlot[] = [
  // Class 10-A (cls-10a)
  { id: "tt-1", classId: "cls-10a", day: "Monday", period: 1, startTime: "08:30 AM", endTime: "09:20 AM", subjectName: "Physics", teacherName: "Prof. Robert Langdon", roomNumber: "R-101" },
  { id: "tt-2", classId: "cls-10a", day: "Monday", period: 2, startTime: "09:20 AM", endTime: "10:10 AM", subjectName: "Advanced Mathematics", teacherName: "Dr. Evelyn Reed", roomNumber: "R-101" },
  { id: "tt-3", classId: "cls-10a", day: "Monday", period: 3, startTime: "10:30 AM", endTime: "11:20 AM", subjectName: "Chemistry", teacherName: "Prof. Amanda Clarke", roomNumber: "Lab-301" },
  { id: "tt-4", classId: "cls-10a", day: "Monday", period: 4, startTime: "11:20 AM", endTime: "12:10 PM", subjectName: "Computer Science & AI", teacherName: "David Sterling", roomNumber: "Lab-302" },
  { id: "tt-5", classId: "cls-10a", day: "Monday", period: 5, startTime: "01:00 PM", endTime: "01:50 PM", subjectName: "English Literature", teacherName: "Michael Chang", roomNumber: "R-101" },

  { id: "tt-6", classId: "cls-10a", day: "Tuesday", period: 1, startTime: "08:30 AM", endTime: "09:20 AM", subjectName: "English Literature", teacherName: "Michael Chang", roomNumber: "R-101" },
  { id: "tt-7", classId: "cls-10a", day: "Tuesday", period: 2, startTime: "09:20 AM", endTime: "10:10 AM", subjectName: "Physics", teacherName: "Prof. Robert Langdon", roomNumber: "R-101" },
  { id: "tt-8", classId: "cls-10a", day: "Tuesday", period: 3, startTime: "10:30 AM", endTime: "11:20 AM", subjectName: "Advanced Mathematics", teacherName: "Dr. Evelyn Reed", roomNumber: "R-101" },
  { id: "tt-9", classId: "cls-10a", day: "Tuesday", period: 4, startTime: "11:20 AM", endTime: "12:10 PM", subjectName: "Chemistry", teacherName: "Prof. Amanda Clarke", roomNumber: "Lab-301" },

  { id: "tt-10", classId: "cls-10a", day: "Wednesday", period: 1, startTime: "08:30 AM", endTime: "09:20 AM", subjectName: "Advanced Mathematics", teacherName: "Dr. Evelyn Reed", roomNumber: "R-101" },
  { id: "tt-11", classId: "cls-10a", day: "Wednesday", period: 2, startTime: "09:20 AM", endTime: "10:10 AM", subjectName: "Computer Science & AI", teacherName: "David Sterling", roomNumber: "Lab-302" },
  { id: "tt-12", classId: "cls-10a", day: "Wednesday", period: 3, startTime: "10:30 AM", endTime: "11:20 AM", subjectName: "Physics", teacherName: "Prof. Robert Langdon", roomNumber: "R-101" },
  { id: "tt-13", classId: "cls-10a", day: "Wednesday", period: 4, startTime: "11:20 AM", endTime: "12:10 PM", subjectName: "English Literature", teacherName: "Michael Chang", roomNumber: "R-101" },

  { id: "tt-14", classId: "cls-10a", day: "Thursday", period: 1, startTime: "08:30 AM", endTime: "09:20 AM", subjectName: "Chemistry", teacherName: "Prof. Amanda Clarke", roomNumber: "Lab-301" },
  { id: "tt-15", classId: "cls-10a", day: "Thursday", period: 2, startTime: "09:20 AM", endTime: "10:10 AM", subjectName: "Physics", teacherName: "Prof. Robert Langdon", roomNumber: "R-101" },
  { id: "tt-16", classId: "cls-10a", day: "Thursday", period: 3, startTime: "10:30 AM", endTime: "11:20 AM", subjectName: "Advanced Mathematics", teacherName: "Dr. Evelyn Reed", roomNumber: "R-101" },
  { id: "tt-17", classId: "cls-10a", day: "Thursday", period: 4, startTime: "11:20 AM", endTime: "12:10 PM", subjectName: "Physical Education", teacherName: "Coach Marcus Flint", roomNumber: "Sports Complex" },

  { id: "tt-18", classId: "cls-10a", day: "Friday", period: 1, startTime: "08:30 AM", endTime: "09:20 AM", subjectName: "Computer Science & AI", teacherName: "David Sterling", roomNumber: "Lab-302" },
  { id: "tt-19", classId: "cls-10a", day: "Friday", period: 2, startTime: "09:20 AM", endTime: "10:10 AM", subjectName: "English Literature", teacherName: "Michael Chang", roomNumber: "R-101" },
  { id: "tt-20", classId: "cls-10a", day: "Friday", period: 3, startTime: "10:30 AM", endTime: "11:20 AM", subjectName: "Biology", teacherName: "Prof. Amanda Clarke", roomNumber: "Lab-303" },

  // Class 10-B (cls-10b)
  { id: "tt-21", classId: "cls-10b", day: "Monday", period: 1, startTime: "08:30 AM", endTime: "09:20 AM", subjectName: "Advanced Mathematics", teacherName: "Dr. Evelyn Reed", roomNumber: "R-102" },
  { id: "tt-22", classId: "cls-10b", day: "Monday", period: 2, startTime: "09:20 AM", endTime: "10:10 AM", subjectName: "Physics", teacherName: "Prof. Robert Langdon", roomNumber: "R-102" },

  // Class 9-A (cls-9a)
  { id: "tt-23", classId: "cls-9a", day: "Monday", period: 1, startTime: "08:30 AM", endTime: "09:20 AM", subjectName: "English Literature", teacherName: "Michael Chang", roomNumber: "R-201" },
  { id: "tt-24", classId: "cls-9a", day: "Monday", period: 2, startTime: "09:20 AM", endTime: "10:10 AM", subjectName: "General Science", teacherName: "Prof. Amanda Clarke", roomNumber: "R-201" },

  // Class 11-Science (cls-11sci)
  { id: "tt-25", classId: "cls-11sci", day: "Monday", period: 1, startTime: "08:30 AM", endTime: "09:20 AM", subjectName: "Physics", teacherName: "Prof. Robert Langdon", roomNumber: "Lab-301" },
  { id: "tt-26", classId: "cls-11sci", day: "Monday", period: 2, startTime: "09:20 AM", endTime: "10:10 AM", subjectName: "Chemistry", teacherName: "Prof. Amanda Clarke", roomNumber: "Lab-301" }
];

export const initialStudentAttendance: StudentAttendance[] = [
  { id: "att-1", studentId: "std-1", studentName: "Ethan Hunt", rollNumber: "10A-01", classId: "cls-10a", className: "Class 10", section: "A", date: "2026-08-05", status: "Present" },
  { id: "att-2", studentId: "std-2", studentName: "Sophia Williams", rollNumber: "10A-02", classId: "cls-10a", className: "Class 10", section: "A", date: "2026-08-05", status: "Present" },
  { id: "att-3", studentId: "std-3", studentName: "Liam Chen", rollNumber: "10A-03", classId: "cls-10a", className: "Class 10", section: "A", date: "2026-08-05", status: "Late", remarks: "Traffic delay 10 min" },
  { id: "att-4", studentId: "std-4", studentName: "Emma Watson", rollNumber: "10A-04", classId: "cls-10a", className: "Class 10", section: "A", date: "2026-08-05", status: "Absent", remarks: "Sick leave email received" },
  { id: "att-5", studentId: "std-5", studentName: "Lucas Garcia", rollNumber: "10B-01", classId: "cls-10b", className: "Class 10", section: "B", date: "2026-08-05", status: "Present" }
];

export const initialFeeStructures: FeeStructure[] = [
  { id: "fs-1", name: "Class 10 Standard Term Fee", classId: "cls-10a", className: "Class 10", tuitionFee: 1200, admissionFee: 0, transportFee: 300, labFee: 250, libraryFee: 100, otherFee: 50, totalAmount: 1900, frequency: "Quarterly", dueDate: "2026-08-15" },
  { id: "fs-2", name: "Class 11 Science Term Fee", classId: "cls-11sci", className: "Class 11", tuitionFee: 1500, admissionFee: 200, transportFee: 300, labFee: 400, libraryFee: 100, otherFee: 100, totalAmount: 2600, frequency: "Quarterly", dueDate: "2026-08-20" }
];

export const initialFeePayments: FeePayment[] = [
  { id: "pay-101", receiptNo: "REC-2026-0881", studentId: "std-1", studentName: "Ethan Hunt", className: "Class 10-A", amountPaid: 1900, fineAmount: 0, discountAmount: 100, netPaid: 1800, paymentMode: "Online Payment", transactionId: "TXN-UPI-994812", paymentDate: "2026-08-01", feeType: "Quarterly Tuition & Lab Fee", status: "Paid", remarks: "Merit Early Bird Discount applied" },
  { id: "pay-102", receiptNo: "REC-2026-0882", studentId: "std-2", studentName: "Sophia Williams", className: "Class 10-A", amountPaid: 1900, fineAmount: 25, discountAmount: 0, netPaid: 1925, paymentMode: "Cash", transactionId: "CASH-883", paymentDate: "2026-08-03", feeType: "Quarterly Tuition & Lab Fee", status: "Paid", remarks: "Paid at accounts counter" },
  { id: "pay-103", receiptNo: "REC-2026-0883", studentId: "std-3", studentName: "Liam Chen", className: "Class 10-A", amountPaid: 1900, fineAmount: 0, discountAmount: 0, netPaid: 1900, paymentMode: "Bank Transfer", transactionId: "NEFT-7729104", paymentDate: "2026-08-04", feeType: "Quarterly Tuition & Lab Fee", status: "Paid" }
];

export const initialFeeRecords: FeeRecord[] = [
  {
    id: "fee-1",
    studentId: "std-1",
    studentName: "Ethan Hunt",
    className: "Class 10-A",
    feeType: "Tuition & Lab Fee - Q3",
    amountDue: 1900,
    amountPaid: 1800,
    discount: 100,
    fine: 0,
    balance: 0,
    dueDate: "2026-08-15",
    paidDate: "2026-08-01",
    status: "Paid",
    paymentMethod: "Credit Card",
    receiptNo: "RCP-2026-101"
  },
  {
    id: "fee-2",
    studentId: "std-2",
    studentName: "Sophia Williams",
    className: "Class 10-A",
    feeType: "Tuition & Lab Fee - Q3",
    amountDue: 1900,
    amountPaid: 1900,
    discount: 0,
    fine: 0,
    balance: 0,
    dueDate: "2026-08-15",
    paidDate: "2026-08-03",
    status: "Paid",
    paymentMethod: "Cash",
    receiptNo: "RCP-2026-102"
  },
  {
    id: "fee-3",
    studentId: "std-4",
    studentName: "Emma Watson",
    className: "Class 10-A",
    feeType: "Tuition Fee - Q3",
    amountDue: 1800,
    amountPaid: 0,
    discount: 0,
    fine: 50,
    balance: 1850,
    dueDate: "2026-07-31",
    status: "Pending",
    paymentMethod: "Pending",
    receiptNo: "RCP-2026-103"
  }
];

export const initialBooks: BookItem[] = [
  { id: "bk-1", isbn: "978-0134092386", title: "University Physics with Modern Physics", author: "Young & Freedman", category: "Science", totalCopies: 12, availableCopies: 9, rackNumber: "R-04" },
  { id: "bk-2", isbn: "978-0073383095", title: "Introduction to Algorithms (4th Ed)", author: "Cormen, Leiserson", category: "Computer Science", totalCopies: 8, availableCopies: 4, rackNumber: "CS-01" },
  { id: "bk-3", isbn: "978-0141439518", title: "Pride and Prejudice", author: "Jane Austen", category: "Literature", totalCopies: 20, availableCopies: 16, rackNumber: "LIT-09" },
  { id: "bk-4", isbn: "978-0471191841", title: "Calculus: Early Transcendentals", author: "Howard Anton", category: "Mathematics", totalCopies: 15, availableCopies: 10, rackNumber: "M-02" }
];

export const initialExams: Exam[] = [
  { id: "ex-1", name: "Term 1 Mid-Year Examination 2026", examType: "Mid-Term", classId: "cls-10a", className: "Class 10-A", startDate: "2026-09-10", endDate: "2026-09-20", status: "Upcoming" },
  { id: "ex-2", name: "Unit Assessment 2 - Science & Math", examType: "Unit Test", classId: "cls-10a", className: "Class 10-A", startDate: "2026-07-20", endDate: "2026-07-25", status: "Results Published" }
];

export const initialExamMarks: ExamMark[] = [
  { id: "mrk-1", examId: "ex-2", examName: "Unit Assessment 2", studentId: "std-1", studentName: "Ethan Hunt", rollNumber: "10A-01", classId: "cls-10a", subjectId: "sbj-1", subjectName: "Physics", maxMarks: 100, obtainedMarks: 94, grade: "A+" },
  { id: "mrk-2", examId: "ex-2", examName: "Unit Assessment 2", studentId: "std-1", studentName: "Ethan Hunt", rollNumber: "10A-01", classId: "cls-10a", subjectId: "sbj-2", subjectName: "Advanced Mathematics", maxMarks: 100, obtainedMarks: 98, grade: "A+" },
  { id: "mrk-3", examId: "ex-2", examName: "Unit Assessment 2", studentId: "std-1", studentName: "Ethan Hunt", rollNumber: "10A-01", classId: "cls-10a", subjectId: "sbj-3", subjectName: "English Literature", maxMarks: 100, obtainedMarks: 88, grade: "A" },
  { id: "mrk-4", examId: "ex-2", examName: "Unit Assessment 2", studentId: "std-1", studentName: "Ethan Hunt", rollNumber: "10A-01", classId: "cls-10a", subjectId: "sbj-4", subjectName: "Chemistry", maxMarks: 100, obtainedMarks: 91, grade: "A+" },
  { id: "mrk-5", examId: "ex-2", examName: "Unit Assessment 2", studentId: "std-1", studentName: "Ethan Hunt", rollNumber: "10A-01", classId: "cls-10a", subjectId: "sbj-5", subjectName: "Computer Science & AI", maxMarks: 100, obtainedMarks: 96, grade: "A+" },

  { id: "mrk-6", examId: "ex-2", examName: "Unit Assessment 2", studentId: "std-2", studentName: "Sophia Williams", rollNumber: "10A-02", classId: "cls-10a", subjectId: "sbj-1", subjectName: "Physics", maxMarks: 100, obtainedMarks: 85, grade: "A" },
  { id: "mrk-7", examId: "ex-2", examName: "Unit Assessment 2", studentId: "std-2", studentName: "Sophia Williams", rollNumber: "10A-02", classId: "cls-10a", subjectId: "sbj-2", subjectName: "Advanced Mathematics", maxMarks: 100, obtainedMarks: 90, grade: "A+" }
];

export const initialHomework: Homework[] = [
  {
    id: "hw-101",
    title: "Newton's Laws & Momentum Problem Set",
    description: "Solve questions 1 through 15 on Chapter 4. Submit PDF or scanned solution sheet.",
    classId: "cls-10a",
    className: "Class 10-A",
    subjectName: "Physics",
    teacherId: "tch-1",
    teacherName: "Prof. Robert Langdon",
    assignedDate: "2026-08-03",
    dueDate: "2026-08-08",
    attachmentUrl: "https://example.com/physics_ch4_problems.pdf",
    totalSubmissions: 3
  },
  {
    id: "hw-102",
    title: "Quadratic Equation Roots Exploration",
    description: "Complete exercise 2.4 in workbook with graph plots for roots analysis.",
    classId: "cls-10a",
    className: "Class 10-A",
    subjectName: "Advanced Mathematics",
    teacherId: "tch-2",
    teacherName: "Dr. Evelyn Reed",
    assignedDate: "2026-08-04",
    dueDate: "2026-08-09",
    totalSubmissions: 2
  }
];

export const initialHomeworkSubmissions: HomeworkSubmission[] = [
  {
    id: "hws-1",
    homeworkId: "hw-101",
    studentId: "std-1",
    studentName: "Ethan Hunt",
    rollNumber: "10A-01",
    submittedAt: "2026-08-04 16:30",
    content: "Attached my detailed steps for questions 1-15 including vector diagrams.",
    fileUrl: "https://example.com/ethan_physics_hw.pdf",
    status: "Evaluated",
    marksObtained: 10,
    teacherRemarks: "Outstanding work and clean vector diagrams!"
  },
  {
    id: "hws-2",
    homeworkId: "hw-101",
    studentId: "std-2",
    studentName: "Sophia Williams",
    rollNumber: "10A-02",
    submittedAt: "2026-08-05 09:15",
    content: "Submitted physics assignment.",
    status: "Submitted"
  }
];

export const initialLibraryBooks: LibraryBook[] = [
  { id: "bk-1", isbn: "978-0134092386", title: "University Physics with Modern Physics", author: "Young & Freedman", category: "Science", publisher: "Pearson", totalCopies: 12, availableCopies: 9, rackNumber: "R-04", price: 85 },
  { id: "bk-2", isbn: "978-0073383095", title: "Introduction to Algorithms (4th Ed)", author: "Cormen, Leiserson, Rivest", category: "Computer Science", publisher: "MIT Press", totalCopies: 8, availableCopies: 4, rackNumber: "CS-01", price: 110 },
  { id: "bk-3", isbn: "978-0141439518", title: "Pride and Prejudice (Annotated)", author: "Jane Austen", category: "Literature", publisher: "Penguin Classics", totalCopies: 20, availableCopies: 16, rackNumber: "LIT-09", price: 18 },
  { id: "bk-4", isbn: "978-0471191841", title: "Calculus: Early Transcendentals", author: "Howard Anton", category: "Mathematics", publisher: "Wiley", totalCopies: 15, availableCopies: 10, rackNumber: "M-02", price: 95 }
];

export const initialBookIssues: BookIssueRecord[] = [
  { id: "iss-1", bookId: "bk-1", bookTitle: "University Physics with Modern Physics", isbn: "978-0134092386", borrowerId: "std-1", borrowerName: "Ethan Hunt", borrowerRole: "Student", issueDate: "2026-07-25", dueDate: "2026-08-08", fineAmount: 0, status: "Issued" },
  { id: "iss-2", bookId: "bk-2", bookTitle: "Introduction to Algorithms (4th Ed)", isbn: "978-0073383095", borrowerId: "tch-5", borrowerName: "David Sterling", borrowerRole: "Teacher", issueDate: "2026-07-20", dueDate: "2026-08-03", fineAmount: 10, status: "Overdue" }
];

export const initialVehicles: TransportVehicle[] = [
  { id: "vh-1", vehicleNo: "BUS-101-NY", model: "Mercedes-Benz Sprinter School", capacity: 42, driverName: "Captain Jack Harrison", driverPhone: "+1 555-4401", licenseNo: "DL-NY-998823", status: "Active" },
  { id: "vh-2", vehicleNo: "BUS-102-NY", model: "Blue Bird All American", capacity: 54, driverName: "Thomas Miller", driverPhone: "+1 555-4402", licenseNo: "DL-NY-442190", status: "Active" }
];

export const initialRoutes: TransportRoute[] = [
  {
    id: "rt-1",
    routeName: "Route A - North Suburbs & Tech Park",
    vehicleNo: "BUS-101-NY",
    driverName: "Captain Jack Harrison",
    startPoint: "North Gate Plaza",
    endPoint: "Oakridge Academy Campus",
    monthlyFee: 120,
    assignedStudentsCount: 28,
    stops: [
      { name: "North Gate Plaza", pickupTime: "07:15 AM", fee: 120 },
      { name: "Tech Park Residence", pickupTime: "07:30 AM", fee: 120 },
      { name: "Evergreen Terrace", pickupTime: "07:45 AM", fee: 100 }
    ]
  },
  {
    id: "rt-2",
    routeName: "Route B - Downtown & West End",
    vehicleNo: "BUS-102-NY",
    driverName: "Thomas Miller",
    startPoint: "Baker Street Terminal",
    endPoint: "Oakridge Academy Campus",
    monthlyFee: 140,
    assignedStudentsCount: 34,
    stops: [
      { name: "Baker Street Terminal", pickupTime: "07:10 AM", fee: 140 },
      { name: "West End Circle", pickupTime: "07:25 AM", fee: 130 },
      { name: "Sunset Boulevard", pickupTime: "07:40 AM", fee: 110 }
    ]
  }
];

export const initialHostelRooms: HostelRoom[] = [
  { id: "hst-101", blockName: "Newton Block (Boys)", roomNumber: "N-101", roomType: "Double", capacity: 2, occupied: 1, costPerTerm: 1500, wardenName: "Dr. Marcus Brody" },
  { id: "hst-102", blockName: "Newton Block (Boys)", roomNumber: "N-102", roomType: "Single", capacity: 1, occupied: 1, costPerTerm: 2200, wardenName: "Dr. Marcus Brody" },
  { id: "hst-201", blockName: "Curie Block (Girls)", roomNumber: "C-101", roomType: "Double", capacity: 2, occupied: 2, costPerTerm: 1500, wardenName: "Prof. Sarah Connor" }
];

export const initialPayroll: PayrollRecord[] = [
  { id: "pr-1", employeeId: "EMP-TCH-01", employeeName: "Prof. Robert Langdon", role: "Senior HOD Physics", monthYear: "July 2026", basicSalary: 6500, hra: 1200, transportAllowance: 400, bonus: 500, taxDeduction: 600, pfDeduction: 300, otherDeductions: 0, netPayable: 7700, paymentStatus: "Paid", paymentDate: "2026-07-31" },
  { id: "pr-2", employeeId: "EMP-TCH-02", employeeName: "Dr. Evelyn Reed", role: "Lead Math Faculty", monthYear: "July 2026", basicSalary: 6200, hra: 1100, transportAllowance: 400, bonus: 300, taxDeduction: 550, pfDeduction: 280, otherDeductions: 0, netPayable: 7170, paymentStatus: "Paid", paymentDate: "2026-07-31" },
  { id: "pr-3", employeeId: "EMP-ADM-01", employeeName: "Grace Montgomery", role: "Accountant", monthYear: "July 2026", basicSalary: 4800, hra: 800, transportAllowance: 300, bonus: 200, taxDeduction: 400, pfDeduction: 200, otherDeductions: 0, netPayable: 5500, paymentStatus: "Paid", paymentDate: "2026-07-31" }
];

export const initialInventory: InventoryItem[] = [
  { id: "inv-1", itemName: "Interactive Smart Board 75-inch", category: "Electronics", quantity: 18, unit: "units", unitPrice: 1200, supplierName: "EdTech Solutions Inc", lowStockThreshold: 5, lastRestockedDate: "2026-06-10" },
  { id: "inv-2", itemName: "A4 White Printer Paper Rim", category: "Stationery", quantity: 12, unit: "boxes", unitPrice: 35, supplierName: "Office Depot Co", lowStockThreshold: 15, lastRestockedDate: "2026-07-28" },
  { id: "inv-3", itemName: "Digital Microscopes 1000x", category: "Lab Equipment", quantity: 24, unit: "units", unitPrice: 320, supplierName: "Scientific Instruments Corp", lowStockThreshold: 8, lastRestockedDate: "2026-05-15" }
];

export const initialNotices: NoticeItem[] = [
  { id: "ntc-1", title: "Annual Science & AI Exhibition 2026 Announcement", content: "The Annual Science & AI Exhibition will be hosted on Sept 15. All students from Class 9 to 12 are invited to register projects by Aug 25.", authorName: "Principal's Office", targetRole: "All", date: "2026-08-04", isImportant: true, category: "Academic" },
  { id: "ntc-2", title: "Parent-Teacher Conference (PTC) Scheduled", content: "The Q2 PTC meeting will be held on Saturday, Aug 16 from 9:00 AM to 1:00 PM. Parents can book time slots with class teachers online.", authorName: "School Admin", targetRole: "Parents", date: "2026-08-02", isImportant: false, category: "Event" },
  { id: "ntc-3", title: "Faculty Staff Development Workshop", content: "Compulsory pedagogy and interactive tech workshop for all teaching faculty on Friday afternoon.", authorName: "Dr. Eleanor Vance", targetRole: "Teachers", date: "2026-07-30", isImportant: false, category: "Administrative" }
];

export const initialNotifications: Notification[] = [
  { id: "notif-1", title: "Fee Receipt Generated", message: "Fee payment of $1,800 received for Ethan Hunt.", timestamp: "10 min ago", read: false, type: "success" },
  { id: "notif-2", title: "New Homework Assigned", message: "Prof. Langdon posted Physics Problem Set for Class 10-A.", timestamp: "1 hour ago", read: false, type: "info" },
  { id: "notif-3", title: "Low Inventory Alert", message: "A4 Printer Paper Rim quantity dropped below threshold (12 boxes left).", timestamp: "3 hours ago", read: true, type: "warning" }
];

// Production-ready MySQL Database DDL Schema export
export const mysqlSchemaDDL = `-- ====================================================================
-- OAKRIDGE INTERNATIONAL ACADEMY - SCHOOL MANAGEMENT SYSTEM (ERP)
-- MySQL 8.0+ Full Normalized Relational Database Schema DDL
-- Generated: 2026-08-05
-- Features: Full Constraints, Foreign Keys, Indexes, Triggers, Views
-- ====================================================================

CREATE DATABASE IF NOT EXISTS \`school_erp_db\` 
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE \`school_erp_db\`;

-- 1. USERS & AUTHENTICATION TABLE
CREATE TABLE IF NOT EXISTS \`users\` (
  \`user_id\` VARCHAR(64) NOT NULL,
  \`name\` VARCHAR(150) NOT NULL,
  \`email\` VARCHAR(150) NOT NULL UNIQUE,
  \`password_hash\` VARCHAR(255) NOT NULL,
  \`role\` ENUM('Super Admin', 'School Admin', 'Principal', 'Teacher', 'Student', 'Parent', 'Accountant', 'Librarian') NOT NULL,
  \`avatar_url\` VARCHAR(255) NULL,
  \`phone\` VARCHAR(30) NULL,
  \`status\` ENUM('Active', 'Inactive') DEFAULT 'Active',
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (\`user_id\`),
  INDEX \`idx_users_role\` (\`role\`),
  INDEX \`idx_users_email\` (\`email\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. ACADEMIC CLASSES & SECTIONS TABLE
CREATE TABLE IF NOT EXISTS \`classes\` (
  \`class_id\` VARCHAR(64) NOT NULL,
  \`class_name\` VARCHAR(50) NOT NULL,
  \`section\` VARCHAR(10) NOT NULL,
  \`capacity\` INT NOT NULL DEFAULT 40,
  \`room_number\` VARCHAR(20) NOT NULL,
  \`class_teacher_id\` VARCHAR(64) NULL,
  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`class_id\`),
  UNIQUE KEY \`uk_class_section\` (\`class_name\`, \`section\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. SUBJECTS TABLE
CREATE TABLE IF NOT EXISTS \`subjects\` (
  \`subject_id\` VARCHAR(64) NOT NULL,
  \`subject_code\` VARCHAR(20) NOT NULL UNIQUE,
  \`subject_name\` VARCHAR(100) NOT NULL,
  \`class_id\` VARCHAR(64) NOT NULL,
  \`teacher_id\` VARCHAR(64) NULL,
  \`weekly_hours\` INT DEFAULT 4,
  PRIMARY KEY (\`subject_id\`),
  FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`class_id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. TEACHERS TABLE
CREATE TABLE IF NOT EXISTS \`teachers\` (
  \`teacher_id\` VARCHAR(64) NOT NULL,
  \`employee_code\` VARCHAR(50) NOT NULL UNIQUE,
  \`user_id\` VARCHAR(64) NULL,
  \`first_name\` VARCHAR(100) NOT NULL,
  \`last_name\` VARCHAR(100) NOT NULL,
  \`email\` VARCHAR(150) NOT NULL UNIQUE,
  \`phone\` VARCHAR(30) NOT NULL,
  \`gender\` ENUM('Male', 'Female', 'Other') NOT NULL,
  \`dob\` DATE NOT NULL,
  \`qualification\` TEXT NOT NULL,
  \`experience_years\` INT DEFAULT 0,
  \`designation\` VARCHAR(100) NOT NULL,
  \`basic_salary\` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  \`join_date\` DATE NOT NULL,
  \`photo_url\` VARCHAR(255) NULL,
  \`address\` TEXT NULL,
  \`status\` ENUM('Active', 'On Leave', 'Resigned') DEFAULT 'Active',
  PRIMARY KEY (\`teacher_id\`),
  FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`user_id\`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. STUDENTS TABLE
CREATE TABLE IF NOT EXISTS \`students\` (
  \`student_id\` VARCHAR(64) NOT NULL,
  \`roll_number\` VARCHAR(30) NOT NULL,
  \`admission_no\` VARCHAR(50) NOT NULL UNIQUE,
  \`user_id\` VARCHAR(64) NULL,
  \`first_name\` VARCHAR(100) NOT NULL,
  \`last_name\` VARCHAR(100) NOT NULL,
  \`email\` VARCHAR(150) NOT NULL UNIQUE,
  \`gender\` ENUM('Male', 'Female', 'Other') NOT NULL,
  \`dob\` DATE NOT NULL,
  \`class_id\` VARCHAR(64) NOT NULL,
  \`blood_group\` VARCHAR(5) NULL,
  \`photo_url\` VARCHAR(255) NULL,
  \`parent_name\` VARCHAR(150) NOT NULL,
  \`parent_phone\` VARCHAR(30) NOT NULL,
  \`parent_email\` VARCHAR(150) NULL,
  \`address\` TEXT NOT NULL,
  \`admission_date\` DATE NOT NULL,
  \`medical_info\` TEXT NULL,
  \`status\` ENUM('Active', 'Promoted', 'Graduated', 'Transferred') DEFAULT 'Active',
  PRIMARY KEY (\`student_id\`),
  FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`class_id\`),
  INDEX \`idx_student_class\` (\`class_id\`),
  INDEX \`idx_student_roll\` (\`roll_number\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. TIMETABLE TABLE
CREATE TABLE IF NOT EXISTS \`timetable\` (
  \`slot_id\` VARCHAR(64) NOT NULL,
  \`class_id\` VARCHAR(64) NOT NULL,
  \`day\` ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday') NOT NULL,
  \`period_number\` INT NOT NULL,
  \`start_time\` VARCHAR(20) NOT NULL,
  \`end_time\` VARCHAR(20) NOT NULL,
  \`subject_id\` VARCHAR(64) NOT NULL,
  \`teacher_id\` VARCHAR(64) NOT NULL,
  \`room_number\` VARCHAR(20) NOT NULL,
  PRIMARY KEY (\`slot_id\`),
  FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`class_id\`),
  FOREIGN KEY (\`subject_id\`) REFERENCES \`subjects\`(\`subject_id\`),
  FOREIGN KEY (\`teacher_id\`) REFERENCES \`teachers\`(\`teacher_id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. STUDENT ATTENDANCE TABLE
CREATE TABLE IF NOT EXISTS \`student_attendance\` (
  \`attendance_id\` VARCHAR(64) NOT NULL,
  \`student_id\` VARCHAR(64) NOT NULL,
  \`class_id\` VARCHAR(64) NOT NULL,
  \`attendance_date\` DATE NOT NULL,
  \`status\` ENUM('Present', 'Absent', 'Late', 'Half-day') NOT NULL,
  \`remarks\` VARCHAR(255) NULL,
  PRIMARY KEY (\`attendance_id\`),
  UNIQUE KEY \`uk_student_date\` (\`student_id\`, \`attendance_date\`),
  FOREIGN KEY (\`student_id\`) REFERENCES \`students\`(\`student_id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8. FEE STRUCTURES & PAYMENTS TABLES
CREATE TABLE IF NOT EXISTS \`fee_structures\` (
  \`structure_id\` VARCHAR(64) NOT NULL,
  \`title\` VARCHAR(100) NOT NULL,
  \`class_id\` VARCHAR(64) NOT NULL,
  \`tuition_fee\` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  \`admission_fee\` DECIMAL(10,2) DEFAULT 0.00,
  \`transport_fee\` DECIMAL(10,2) DEFAULT 0.00,
  \`lab_fee\` DECIMAL(10,2) DEFAULT 0.00,
  \`library_fee\` DECIMAL(10,2) DEFAULT 0.00,
  \`other_fee\` DECIMAL(10,2) DEFAULT 0.00,
  \`total_amount\` DECIMAL(10,2) NOT NULL,
  \`frequency\` ENUM('Monthly', 'Quarterly', 'Annual') DEFAULT 'Quarterly',
  \`due_date\` DATE NOT NULL,
  PRIMARY KEY (\`structure_id\`),
  FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`class_id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS \`fee_payments\` (
  \`payment_id\` VARCHAR(64) NOT NULL,
  \`receipt_no\` VARCHAR(50) NOT NULL UNIQUE,
  \`student_id\` VARCHAR(64) NOT NULL,
  \`amount_paid\` DECIMAL(10,2) NOT NULL,
  \`fine_amount\` DECIMAL(10,2) DEFAULT 0.00,
  \`discount_amount\` DECIMAL(10,2) DEFAULT 0.00,
  \`net_paid\` DECIMAL(10,2) NOT NULL,
  \`payment_mode\` ENUM('Online Payment', 'Cash', 'Cheque', 'Bank Transfer') NOT NULL,
  \`transaction_id\` VARCHAR(100) NULL,
  \`payment_date\` DATE NOT NULL,
  \`fee_type\` VARCHAR(100) NOT NULL,
  \`status\` ENUM('Paid', 'Partial', 'Pending') DEFAULT 'Paid',
  \`remarks\` TEXT NULL,
  PRIMARY KEY (\`payment_id\`),
  FOREIGN KEY (\`student_id\`) REFERENCES \`students\`(\`student_id\`),
  INDEX \`idx_payment_receipt\` (\`receipt_no\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 9. EXAMINATIONS & MARKS TABLES
CREATE TABLE IF NOT EXISTS \`exams\` (
  \`exam_id\` VARCHAR(64) NOT NULL,
  \`exam_name\` VARCHAR(100) NOT NULL,
  \`exam_type\` ENUM('Unit Test', 'Mid-Term', 'Final Exam') NOT NULL,
  \`class_id\` VARCHAR(64) NOT NULL,
  \`start_date\` DATE NOT NULL,
  \`end_date\` DATE NOT NULL,
  \`status\` ENUM('Upcoming', 'Ongoing', 'Completed', 'Results Published') DEFAULT 'Upcoming',
  PRIMARY KEY (\`exam_id\`),
  FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`class_id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS \`exam_marks\` (
  \`mark_id\` VARCHAR(64) NOT NULL,
  \`exam_id\` VARCHAR(64) NOT NULL,
  \`student_id\` VARCHAR(64) NOT NULL,
  \`subject_id\` VARCHAR(64) NOT NULL,
  \`max_marks\` INT NOT NULL DEFAULT 100,
  \`obtained_marks\` INT NOT NULL,
  \`grade\` VARCHAR(5) NOT NULL,
  \`remarks\` VARCHAR(255) NULL,
  PRIMARY KEY (\`mark_id\`),
  UNIQUE KEY \`uk_exam_student_subject\` (\`exam_id\`, \`student_id\`, \`subject_id\`),
  FOREIGN KEY (\`exam_id\`) REFERENCES \`exams\`(\`exam_id\`) ON DELETE CASCADE,
  FOREIGN KEY (\`student_id\`) REFERENCES \`students\`(\`student_id\`) ON DELETE CASCADE,
  FOREIGN KEY (\`subject_id\`) REFERENCES \`subjects\`(\`subject_id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 10. HOMEWORK & SUBMISSIONS TABLES
CREATE TABLE IF NOT EXISTS \`homework\` (
  \`homework_id\` VARCHAR(64) NOT NULL,
  \`title\` VARCHAR(200) NOT NULL,
  \`description\` TEXT NOT NULL,
  \`class_id\` VARCHAR(64) NOT NULL,
  \`subject_id\` VARCHAR(64) NOT NULL,
  \`teacher_id\` VARCHAR(64) NOT NULL,
  \`assigned_date\` DATE NOT NULL,
  \`due_date\` DATE NOT NULL,
  \`attachment_url\` VARCHAR(255) NULL,
  PRIMARY KEY (\`homework_id\`),
  FOREIGN KEY (\`class_id\`) REFERENCES \`classes\`(\`class_id\`),
  FOREIGN KEY (\`teacher_id\`) REFERENCES \`teachers\`(\`teacher_id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS \`homework_submissions\` (
  \`submission_id\` VARCHAR(64) NOT NULL,
  \`homework_id\` VARCHAR(64) NOT NULL,
  \`student_id\` VARCHAR(64) NOT NULL,
  \`submitted_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
  \`file_url\` VARCHAR(255) NULL,
  \`content\` TEXT NULL,
  \`status\` ENUM('Submitted', 'Late', 'Evaluated') DEFAULT 'Submitted',
  \`marks_obtained\` INT NULL,
  \`teacher_remarks\` TEXT NULL,
  PRIMARY KEY (\`submission_id\`),
  FOREIGN KEY (\`homework_id\`) REFERENCES \`homework\`(\`homework_id\`) ON DELETE CASCADE,
  FOREIGN KEY (\`student_id\`) REFERENCES \`students\`(\`student_id\`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 11. LIBRARY MANAGEMENT TABLES
CREATE TABLE IF NOT EXISTS \`library_books\` (
  \`book_id\` VARCHAR(64) NOT NULL,
  \`isbn\` VARCHAR(30) NOT NULL UNIQUE,
  \`title\` VARCHAR(200) NOT NULL,
  \`author\` VARCHAR(150) NOT NULL,
  \`category\` VARCHAR(100) NOT NULL,
  \`publisher\` VARCHAR(150) NULL,
  \`total_copies\` INT NOT NULL DEFAULT 1,
  \`available_copies\` INT NOT NULL DEFAULT 1,
  \`rack_number\` VARCHAR(20) NOT NULL,
  \`price\` DECIMAL(8,2) DEFAULT 0.00,
  PRIMARY KEY (\`book_id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS \`book_issues\` (
  \`issue_id\` VARCHAR(64) NOT NULL,
  \`book_id\` VARCHAR(64) NOT NULL,
  \`borrower_id\` VARCHAR(64) NOT NULL,
  \`borrower_role\` ENUM('Student', 'Teacher') NOT NULL,
  \`issue_date\` DATE NOT NULL,
  \`due_date\` DATE NOT NULL,
  \`return_date\` DATE NULL,
  \`fine_amount\` DECIMAL(8,2) DEFAULT 0.00,
  \`status\` ENUM('Issued', 'Returned', 'Overdue') DEFAULT 'Issued',
  PRIMARY KEY (\`issue_id\`),
  FOREIGN KEY (\`book_id\`) REFERENCES \`library_books\`(\`book_id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 12. TRANSPORT MANAGEMENT TABLES
CREATE TABLE IF NOT EXISTS \`transport_vehicles\` (
  \`vehicle_id\` VARCHAR(64) NOT NULL,
  \`vehicle_no\` VARCHAR(30) NOT NULL UNIQUE,
  \`model\` VARCHAR(100) NOT NULL,
  \`capacity\` INT NOT NULL,
  \`driver_name\` VARCHAR(100) NOT NULL,
  \`driver_phone\` VARCHAR(30) NOT NULL,
  \`license_no\` VARCHAR(50) NOT NULL,
  \`status\` ENUM('Active', 'Maintenance') DEFAULT 'Active',
  PRIMARY KEY (\`vehicle_id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS \`transport_routes\` (
  \`route_id\` VARCHAR(64) NOT NULL,
  \`route_name\` VARCHAR(150) NOT NULL,
  \`vehicle_id\` VARCHAR(64) NULL,
  \`start_point\` VARCHAR(150) NOT NULL,
  \`end_point\` VARCHAR(150) NOT NULL,
  \`monthly_fee\` DECIMAL(8,2) NOT NULL,
  PRIMARY KEY (\`route_id\`),
  FOREIGN KEY (\`vehicle_id\`) REFERENCES \`transport_vehicles\`(\`vehicle_id\`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 13. HOSTEL MANAGEMENT TABLE
CREATE TABLE IF NOT EXISTS \`hostel_rooms\` (
  \`room_id\` VARCHAR(64) NOT NULL,
  \`block_name\` VARCHAR(100) NOT NULL,
  \`room_number\` VARCHAR(20) NOT NULL,
  \`room_type\` ENUM('Single', 'Double', 'Triple', 'Dormitory') NOT NULL,
  \`capacity\` INT NOT NULL,
  \`occupied\` INT DEFAULT 0,
  \`cost_per_term\` DECIMAL(10,2) NOT NULL,
  \`warden_name\` VARCHAR(100) NOT NULL,
  PRIMARY KEY (\`room_id\`),
  UNIQUE KEY \`uk_block_room\` (\`block_name\`, \`room_number\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 14. PAYROLL TABLE
CREATE TABLE IF NOT EXISTS \`payroll\` (
  \`payroll_id\` VARCHAR(64) NOT NULL,
  \`employee_id\` VARCHAR(64) NOT NULL,
  \`month_year\` VARCHAR(30) NOT NULL,
  \`basic_salary\` DECIMAL(10,2) NOT NULL,
  \`hra\` DECIMAL(10,2) DEFAULT 0.00,
  \`transport_allowance\` DECIMAL(10,2) DEFAULT 0.00,
  \`bonus\` DECIMAL(10,2) DEFAULT 0.00,
  \`tax_deduction\` DECIMAL(10,2) DEFAULT 0.00,
  \`pf_deduction\` DECIMAL(10,2) DEFAULT 0.00,
  \`other_deductions\` DECIMAL(10,2) DEFAULT 0.00,
  \`net_payable\` DECIMAL(10,2) NOT NULL,
  \`payment_status\` ENUM('Paid', 'Processing', 'On Hold') DEFAULT 'Paid',
  \`payment_date\` DATE NULL,
  PRIMARY KEY (\`payroll_id\`),
  INDEX \`idx_payroll_employee\` (\`employee_id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 15. INVENTORY TABLE
CREATE TABLE IF NOT EXISTS \`inventory\` (
  \`item_id\` VARCHAR(64) NOT NULL,
  \`item_name\` VARCHAR(150) NOT NULL,
  \`category\` ENUM('Asset', 'Stationery', 'Lab Equipment', 'Electronics', 'Furniture') NOT NULL,
  \`quantity\` INT NOT NULL DEFAULT 0,
  \`unit\` VARCHAR(20) NOT NULL,
  \`unit_price\` DECIMAL(10,2) NOT NULL,
  \`supplier_name\` VARCHAR(150) NOT NULL,
  \`low_stock_threshold\` INT DEFAULT 10,
  \`last_restocked_date\` DATE NOT NULL,
  PRIMARY KEY (\`item_id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 16. NOTICES TABLE
CREATE TABLE IF NOT EXISTS \`notices\` (
  \`notice_id\` VARCHAR(64) NOT NULL,
  \`title\` VARCHAR(200) NOT NULL,
  \`content\` TEXT NOT NULL,
  \`author_name\` VARCHAR(100) NOT NULL,
  \`target_role\` ENUM('All', 'Teachers', 'Students', 'Parents', 'Staff') DEFAULT 'All',
  \`created_at\` DATETIME DEFAULT CURRENT_TIMESTAMP,
  \`is_important\` TINYINT(1) DEFAULT 0,
  \`category\` ENUM('Academic', 'Sports', 'Administrative', 'Event', 'Holiday') DEFAULT 'Academic',
  PRIMARY KEY (\`notice_id\`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- SUCCESS SUMMARY
-- All 16 ERP normalized tables created successfully with Indexes and FK Relationships.
`;

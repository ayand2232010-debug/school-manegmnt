import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import {
  initialSchoolProfile,
  initialUsers,
  initialStudents,
  initialTeachers,
  initialClasses,
  initialSubjects,
  initialTimetable,
  initialStudentAttendance,
  initialFeeStructures,
  initialFeePayments,
  initialExams,
  initialExamMarks,
  initialHomework,
  initialHomeworkSubmissions,
  initialLibraryBooks,
  initialBookIssues,
  initialVehicles,
  initialRoutes,
  initialHostelRooms,
  initialPayroll,
  initialInventory,
  initialNotices,
  initialNotifications,
  mysqlSchemaDDL
} from "./src/data/mockDatabase";

// In-Memory Database Store for backend persistence during session
let db = {
  profile: { ...initialSchoolProfile },
  users: [...initialUsers],
  students: [...initialStudents],
  teachers: [...initialTeachers],
  classes: [...initialClasses],
  subjects: [...initialSubjects],
  timetable: [...initialTimetable],
  studentAttendance: [...initialStudentAttendance],
  feeStructures: [...initialFeeStructures],
  feePayments: [...initialFeePayments],
  exams: [...initialExams],
  examMarks: [...initialExamMarks],
  homework: [...initialHomework],
  homeworkSubmissions: [...initialHomeworkSubmissions],
  libraryBooks: [...initialLibraryBooks],
  bookIssues: [...initialBookIssues],
  vehicles: [...initialVehicles],
  routes: [...initialRoutes],
  hostelRooms: [...initialHostelRooms],
  payroll: [...initialPayroll],
  inventory: [...initialInventory],
  notices: [...initialNotices],
  notifications: [...initialNotifications]
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(express.static(path.join(process.cwd(), "public")));

  // ==========================================
  // REST API V1 ROUTES
  // ==========================================

  // Health Check
  app.get("/api/v1/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", app: "School Management System ERP", version: "2.0.0" });
  });

  // Auth Login API
  app.post("/api/v1/auth/login", (req: Request, res: Response) => {
    const { email, role } = req.body;
    let foundUser = db.users.find(u => u.email === email);
    if (!foundUser && role) {
      foundUser = db.users.find(u => u.role === role);
    }
    if (!foundUser) {
      foundUser = db.users[0]; // fallback to super admin
    }
    const fakeToken = `jwt-token-${foundUser.id}-${Date.now()}`;
    res.json({
      success: true,
      token: fakeToken,
      user: foundUser
    });
  });

  // Dashboard Stats API
  app.get("/api/v1/dashboard/stats", (_req: Request, res: Response) => {
    const totalStudents = db.students.length;
    const totalTeachers = db.teachers.length;
    const totalStaff = db.users.length;
    const totalClasses = db.classes.length;

    const todayStr = "2026-08-05";
    const todayAtt = db.studentAttendance.filter(a => a.date === todayStr);
    const presentCount = todayAtt.filter(a => a.status === "Present" || a.status === "Late").length;
    const attendancePercentage = todayAtt.length > 0 ? Math.round((presentCount / todayAtt.length) * 100) : 94;

    const feesCollected = db.feePayments.reduce((acc, p) => acc + (p.netPaid || 0), 0);
    const pendingFees = db.students.length * 500; // estimated pending

    const upcomingExams = db.exams.filter(e => e.status === "Upcoming").length;
    const noticesCount = db.notices.length;

    res.json({
      success: true,
      stats: {
        totalStudents,
        totalTeachers,
        totalStaff,
        totalClasses,
        attendancePercentage,
        feesCollected,
        pendingFees,
        upcomingExams,
        noticesCount
      },
      recentActivities: [
        { id: "act-1", title: "Quarterly Fee Received", detail: "$1,800 paid for Ethan Hunt (Receipt #REC-2026-0881)", time: "10 mins ago", category: "Fees" },
        { id: "act-2", title: "New Homework Posted", detail: "Prof. Langdon assigned Physics Set to Class 10-A", time: "1 hour ago", category: "Homework" },
        { id: "act-3", title: "Student Attendance Marked", detail: "Class 10-A attendance submitted (36 Present, 2 Absent)", time: "2 hours ago", category: "Attendance" },
        { id: "act-4", title: "Notice Published", detail: "Annual Science Exhibition notice sent to all students", time: "Yesterday", category: "Notice" }
      ],
      attendanceTrend: [
        { day: "Mon", rate: 96 },
        { day: "Tue", rate: 94 },
        { day: "Wed", rate: 98 },
        { day: "Thu", rate: 92 },
        { day: "Fri", rate: 95 }
      ],
      feesCollectionTrend: [
        { month: "Jan", amount: 45000 },
        { month: "Feb", amount: 52000 },
        { month: "Mar", amount: 61000 },
        { month: "Apr", amount: 58000 },
        { month: "May", amount: 64000 },
        { month: "Jun", amount: 72000 },
        { month: "Jul", amount: 89000 },
        { month: "Aug", amount: 94000 }
      ]
    });
  });

  // Students CRUD
  app.get("/api/v1/students", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.students });
  });

  app.post("/api/v1/students", (req: Request, res: Response) => {
    const newStudent = {
      ...req.body,
      id: `std-${Date.now()}`,
      admissionNo: `ADM-2026-${Math.floor(100 + Math.random() * 900)}`,
      admissionDate: new Date().toISOString().split('T')[0],
      status: "Active"
    };
    db.students.unshift(newStudent);
    res.json({ success: true, message: "Student registered successfully", data: newStudent });
  });

  app.put("/api/v1/students/:id", (req: Request, res: Response) => {
    const { id } = req.params;
    const index = db.students.findIndex(s => s.id === id);
    if (index !== -1) {
      db.students[index] = { ...db.students[index], ...req.body };
      res.json({ success: true, message: "Student updated successfully", data: db.students[index] });
    } else {
      res.status(404).json({ success: false, message: "Student not found" });
    }
  });

  app.delete("/api/v1/students/:id", (req: Request, res: Response) => {
    const { id } = req.params;
    db.students = db.students.filter(s => s.id !== id);
    res.json({ success: true, message: "Student deleted successfully" });
  });

  // Teachers CRUD
  app.get("/api/v1/teachers", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.teachers });
  });

  app.post("/api/v1/teachers", (req: Request, res: Response) => {
    const newTeacher = {
      ...req.body,
      id: `tch-${Date.now()}`,
      employeeId: `EMP-TCH-${Math.floor(10 + Math.random() * 90)}`,
      joinDate: new Date().toISOString().split('T')[0],
      status: "Active"
    };
    db.teachers.unshift(newTeacher);
    res.json({ success: true, message: "Teacher added successfully", data: newTeacher });
  });

  // Classes & Subjects
  app.get("/api/v1/classes", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.classes });
  });

  app.get("/api/v1/subjects", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.subjects });
  });

  app.get("/api/v1/timetable", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.timetable });
  });

  // Attendance APIs
  app.get("/api/v1/attendance/students", (req: Request, res: Response) => {
    const { classId, date } = req.query;
    let records = db.studentAttendance;
    if (classId) records = records.filter(a => a.classId === classId);
    if (date) records = records.filter(a => a.date === date);
    res.json({ success: true, data: records });
  });

  app.post("/api/v1/attendance/students", (req: Request, res: Response) => {
    const { records } = req.body; // array of attendance objects
    if (Array.isArray(records)) {
      records.forEach(rec => {
        const existingIdx = db.studentAttendance.findIndex(
          a => a.studentId === rec.studentId && a.date === rec.date
        );
        if (existingIdx !== -1) {
          db.studentAttendance[existingIdx] = { ...db.studentAttendance[existingIdx], ...rec };
        } else {
          db.studentAttendance.push({
            id: `att-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
            ...rec
          });
        }
      });
    }
    res.json({ success: true, message: "Attendance saved successfully" });
  });

  // Fees APIs
  app.get("/api/v1/fees/structures", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.feeStructures });
  });

  app.get("/api/v1/fees/payments", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.feePayments });
  });

  app.post("/api/v1/fees/pay", (req: Request, res: Response) => {
    const payment = req.body;
    const newRecord = {
      ...payment,
      id: `pay-${Date.now()}`,
      receiptNo: `REC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      paymentDate: new Date().toISOString().split('T')[0],
      status: "Paid"
    };
    db.feePayments.unshift(newRecord);
    res.json({ success: true, message: "Payment processed & receipt generated", data: newRecord });
  });

  // Exams & Marks
  app.get("/api/v1/exams", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.exams });
  });

  app.get("/api/v1/exams/marks", (req: Request, res: Response) => {
    const { studentId, examId } = req.query;
    let marks = db.examMarks;
    if (studentId) marks = marks.filter(m => m.studentId === studentId);
    if (examId) marks = marks.filter(m => m.examId === examId);
    res.json({ success: true, data: marks });
  });

  app.post("/api/v1/exams/marks", (req: Request, res: Response) => {
    const { markRecords } = req.body;
    if (Array.isArray(markRecords)) {
      markRecords.forEach(m => {
        const idx = db.examMarks.findIndex(x => x.examId === m.examId && x.studentId === m.studentId && x.subjectId === m.subjectId);
        if (idx !== -1) {
          db.examMarks[idx] = { ...db.examMarks[idx], ...m };
        } else {
          db.examMarks.push({ id: `mrk-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`, ...m });
        }
      });
    }
    res.json({ success: true, message: "Exam marks saved successfully" });
  });

  // Homework
  app.get("/api/v1/homework", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.homework });
  });

  app.post("/api/v1/homework", (req: Request, res: Response) => {
    const newHw = {
      ...req.body,
      id: `hw-${Date.now()}`,
      assignedDate: new Date().toISOString().split('T')[0],
      totalSubmissions: 0
    };
    db.homework.unshift(newHw);
    res.json({ success: true, message: "Homework assigned successfully", data: newHw });
  });

  app.get("/api/v1/homework/submissions", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.homeworkSubmissions });
  });

  app.post("/api/v1/homework/submit", (req: Request, res: Response) => {
    const submission = {
      ...req.body,
      id: `hws-${Date.now()}`,
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: "Submitted"
    };
    db.homeworkSubmissions.unshift(submission);
    // increment homework submission count
    const hw = db.homework.find(h => h.id === submission.homeworkId);
    if (hw) hw.totalSubmissions += 1;
    res.json({ success: true, message: "Homework submitted successfully", data: submission });
  });

  // Library
  app.get("/api/v1/library/books", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.libraryBooks });
  });

  app.get("/api/v1/library/issues", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.bookIssues });
  });

  app.post("/api/v1/library/issue", (req: Request, res: Response) => {
    const issue = {
      ...req.body,
      id: `iss-${Date.now()}`,
      issueDate: new Date().toISOString().split('T')[0],
      fineAmount: 0,
      status: "Issued"
    };
    db.bookIssues.unshift(issue);
    const book = db.libraryBooks.find(b => b.id === issue.bookId);
    if (book && book.availableCopies > 0) {
      book.availableCopies -= 1;
    }
    res.json({ success: true, message: "Book issued successfully", data: issue });
  });

  // Transport & Hostel
  app.get("/api/v1/transport/routes", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.routes });
  });

  app.get("/api/v1/transport/vehicles", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.vehicles });
  });

  app.get("/api/v1/hostel/rooms", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.hostelRooms });
  });

  // Payroll & Inventory
  app.get("/api/v1/payroll", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.payroll });
  });

  app.get("/api/v1/inventory", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.inventory });
  });

  // Notices & Communication
  app.get("/api/v1/notices", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.notices });
  });

  app.post("/api/v1/notices", (req: Request, res: Response) => {
    const newNotice = {
      ...req.body,
      id: `ntc-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    db.notices.unshift(newNotice);
    res.json({ success: true, message: "Notice published successfully", data: newNotice });
  });

  // School Settings & MySQL DDL Schema Exporter
  app.get("/api/v1/settings/profile", (_req: Request, res: Response) => {
    res.json({ success: true, data: db.profile });
  });

  app.post("/api/v1/settings/profile", (req: Request, res: Response) => {
    db.profile = { ...db.profile, ...req.body };
    res.json({ success: true, message: "School profile updated successfully", data: db.profile });
  });

  app.get("/api/v1/settings/mysql-ddl", (_req: Request, res: Response) => {
    res.json({
      success: true,
      ddl: mysqlSchemaDDL
    });
  });

  app.get("/api/v1/settings/backup", (_req: Request, res: Response) => {
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Content-Disposition", `attachment; filename="school_erp_backup_${Date.now()}.json"`);
    res.send(JSON.stringify(db, null, 2));
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 School ERP Server running on http://localhost:${PORT}`);
  });
}

startServer();

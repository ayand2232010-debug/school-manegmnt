import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Sidebar } from './components/common/Sidebar';
import { Navbar } from './components/common/Navbar';
import { Toast, ToastType } from './components/common/Toast';

// Module Components
import { DashboardView } from './components/modules/DashboardView';
import { StudentManagementView } from './components/modules/StudentManagementView';
import { TeacherManagementView } from './components/modules/TeacherManagementView';
import { AttendanceManagementView } from './components/modules/AttendanceManagementView';
import { FeesManagementView } from './components/modules/FeesManagementView';
import { ExamsManagementView } from './components/modules/ExamsManagementView';
import { HomeworkManagementView } from './components/modules/HomeworkManagementView';
import { TimetableManagementView } from './components/modules/TimetableManagementView';
import { TransportManagementView } from './components/modules/TransportManagementView';
import { LibraryManagementView } from './components/modules/LibraryManagementView';
import { HostelManagementView } from './components/modules/HostelManagementView';
import { PayrollManagementView } from './components/modules/PayrollManagementView';
import { InventoryManagementView } from './components/modules/InventoryManagementView';
import { CommunicationView } from './components/modules/CommunicationView';
import { ReportsAnalyticsView } from './components/modules/ReportsAnalyticsView';
import { SettingsView } from './components/modules/SettingsView';
import { SuperAdminPanel } from './components/modules/SuperAdminPanel';
import { SuperAdminPortal } from './components/superadmin/SuperAdminPortal';
import { SchoolAdminPanel } from './components/modules/SchoolAdminPanel';
import { ERPDashboardView } from './components/modules/ERPDashboardView';
import { LoginView } from './components/modules/LoginView';
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';

const MainAppContent: React.FC = () => {
  useKeyboardNavigation();
  const { activeRole, canAccess, token } = useAuth();
  const [moduleHistory, setModuleHistory] = useState<string[]>(['dashboard']);
  const activeModule = moduleHistory[moduleHistory.length - 1] || 'dashboard';
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<{ message: string; type: ToastType } | null>({
    message: 'Welcome to St. Xavier High School ERP',
    type: 'info'
  });

  const showToast = (message: string, type: ToastType = 'info') => {
    setToast({ message, type });
  };

  const handleNavigate = (mod: string) => {
    if (mod !== activeModule) {
      setModuleHistory(prev => [...prev, mod]);
    }
  };

  const handleBack = () => {
    if (moduleHistory.length > 1) {
      setModuleHistory(prev => prev.slice(0, prev.length - 1));
    } else {
      setModuleHistory(['dashboard']);
    }
  };

  // Redirect to dashboard if the active role doesn't have permission for the current module
  useEffect(() => {
    if (token && !canAccess(activeModule)) {
      setModuleHistory(['dashboard']);
    }
  }, [token, activeRole, activeModule, canAccess]);

  if (!token) {
    return (
      <>
        <LoginView showToast={showToast} />
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </>
    );
  }

  // Decoupled Standalone SaaS Super Admin Portal
  if (activeRole === 'Super Admin') {
    return (
      <>
        <SuperAdminPortal
          showToast={showToast}
          onLaunchSchoolERP={() => {
            setModuleHistory(['adminpanel']);
          }}
        />
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </>
    );
  }

  const renderModuleContent = (moduleKey: string) => {
    switch (moduleKey) {
      case 'superadmin':
        return <SuperAdminPanel showToast={showToast} onNavigate={handleNavigate} />;
      case 'adminpanel':
        return <SchoolAdminPanel showToast={showToast} onNavigate={handleNavigate} />;
      case 'erpdashboard':
        return <ERPDashboardView onNavigate={handleNavigate} showToast={showToast} />;
      case 'dashboard':
        return <DashboardView onNavigate={handleNavigate} showToast={showToast} />;
      case 'students':
        return <StudentManagementView showToast={showToast} />;
      case 'teachers':
        return <TeacherManagementView showToast={showToast} />;
      case 'attendance':
        return <AttendanceManagementView showToast={showToast} />;
      case 'fees':
        return <FeesManagementView showToast={showToast} />;
      case 'exams':
        return <ExamsManagementView showToast={showToast} />;
      case 'homework':
        return <HomeworkManagementView showToast={showToast} />;
      case 'classes':
      case 'timetable':
        return <TimetableManagementView showToast={showToast} />;
      case 'transport':
        return <TransportManagementView showToast={showToast} />;
      case 'library':
        return <LibraryManagementView showToast={showToast} />;
      case 'hostel':
        return <HostelManagementView showToast={showToast} />;
      case 'payroll':
        return <PayrollManagementView showToast={showToast} />;
      case 'inventory':
        return <InventoryManagementView showToast={showToast} />;
      case 'communication':
        return <CommunicationView showToast={showToast} />;
      case 'reports':
        return <ReportsAnalyticsView showToast={showToast} />;
      case 'settings':
        return <SettingsView showToast={showToast} />;
      default:
        return <DashboardView onNavigate={handleNavigate} showToast={showToast} />;
    }
  };

  return (
    <div className="flex h-screen w-screen bg-[#F1F5F9] dark:bg-slate-950 text-slate-800 dark:text-slate-100 overflow-hidden font-sans select-none relative">
      {/* High Density Navigation Sidebar */}
      <Sidebar
        activeModule={activeModule}
        setActiveModule={(mod) => {
          handleNavigate(mod);
          setIsSidebarOpen(false);
        }}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <Navbar
          onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
          onNavigate={handleNavigate}
          onBack={handleBack}
          canGoBack={moduleHistory.length > 1}
          activeModule={activeModule}
        />

        {/* Scrollable Main Content Container */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {renderModuleContent(activeModule)}
        </main>
      </div>

      {/* Global Notification Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <MainAppContent />
      </ThemeProvider>
    </AuthProvider>
  );
}


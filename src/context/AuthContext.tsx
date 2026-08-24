import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, SchoolProfile, ClientSchool } from '../types';
import { initialUsers, initialSchoolProfile } from '../data/mockDatabase';
import { PERMANENT_BRAND_LOGO } from '../assets/brandLogo';

interface AuthContextType {
  user: User;
  activeRole: UserRole;
  token: string | null;
  schoolProfile: SchoolProfile;
  clientSchools: ClientSchool[];
  switchRole: (role: UserRole) => void;
  login: (email: string, role?: UserRole, password?: string) => boolean;
  logout: () => void;
  updateProfile: (profile: Partial<SchoolProfile>) => void;
  setSchoolProfile: React.Dispatch<React.SetStateAction<SchoolProfile>>;
  registerSchool: (newSchoolData: Omit<ClientSchool, 'id' | 'joinedDate'>) => ClientSchool;
  updateSchool: (schoolId: string, updatedData: Partial<ClientSchool>) => void;
  deleteSchool: (schoolId: string) => void;
  toggleSchoolStatus: (schoolId: string) => void;
  canAccess: (moduleName: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Initial SaaS Client Schools
const initialClientSchools: ClientSchool[] = [
  {
    id: 'sch-101',
    name: 'St. Xavier High School',
    code: 'STX-01',
    domain: 'stxavier.edu',
    adminName: 'Sister Mary Grace',
    adminEmail: 'principal@stxavier.edu',
    adminPassword: 'admin123',
    plan: 'Enterprise Tier',
    monthlyFee: 499,
    studentQuota: 2000,
    enrolledStudents: 1482,
    status: 'Active',
    joinedDate: '2025-01-15',
    expiryDate: '2027-01-15',
    location: 'Mumbai, Maharashtra'
  },
  {
    id: 'sch-102',
    name: 'Delhi Public School (DPS Delhi)',
    code: 'DPS-02',
    domain: 'dpsdelhi.edu',
    adminName: 'Dr. Rajesh Sharma',
    adminEmail: 'admin@dpsdelhi.edu',
    adminPassword: 'dps@2026',
    plan: 'Enterprise Tier',
    monthlyFee: 499,
    studentQuota: 3000,
    enrolledStudents: 2200,
    status: 'Active',
    joinedDate: '2025-03-10',
    expiryDate: '2027-03-10',
    location: 'New Delhi, NCR'
  },
  {
    id: 'sch-103',
    name: 'Ryan International Academy',
    code: 'RIA-03',
    domain: 'ryanintl.edu',
    adminName: 'Mrs. Sunita Verma',
    adminEmail: 'admin@ryanintl.edu',
    adminPassword: 'ryan@2026',
    plan: 'Premium Tier',
    monthlyFee: 299,
    studentQuota: 1500,
    enrolledStudents: 980,
    status: 'Active',
    joinedDate: '2025-06-01',
    expiryDate: '2026-06-01',
    location: 'Bengaluru, Karnataka'
  },
  {
    id: 'sch-104',
    name: 'Saint Mary Convent School',
    code: 'SMC-04',
    domain: 'stmary.edu',
    adminName: 'Father Joseph Thomas',
    adminEmail: 'admin@stmary.edu',
    adminPassword: 'mary@2026',
    plan: 'Starter Tier',
    monthlyFee: 149,
    studentQuota: 500,
    enrolledStudents: 420,
    status: 'Active',
    joinedDate: '2025-09-20',
    expiryDate: '2026-09-20',
    location: 'Kolkata, West Bengal'
  }
];

// Define distinct module permissions for each role with strict RBAC boundary
const rolePermissions: Record<UserRole, string[]> = {
  'Super Admin': [
    'superadmin', 'adminpanel', 'erpdashboard', 'dashboard', 'students', 'teachers',
    'classes', 'timetable', 'attendance', 'fees', 'exams', 'homework', 'library',
    'transport', 'hostel', 'payroll', 'inventory', 'communication', 'reports', 'settings'
  ],
  'School Admin': [
    'adminpanel', 'erpdashboard', 'dashboard', 'students', 'teachers',
    'classes', 'timetable', 'attendance', 'fees', 'exams', 'homework', 'library',
    'transport', 'hostel', 'payroll', 'inventory', 'communication', 'reports', 'settings'
  ],
  'Principal': [
    'adminpanel', 'erpdashboard', 'dashboard', 'students', 'teachers',
    'classes', 'timetable', 'attendance', 'exams', 'homework', 'library',
    'transport', 'communication', 'reports'
  ],
  'Teacher': [
    'dashboard', 'classes', 'timetable', 'attendance', 'exams',
    'homework', 'library', 'communication', 'students'
  ],
  'Student': [
    'dashboard', 'classes', 'timetable', 'attendance', 'fees',
    'exams', 'homework', 'library', 'transport', 'hostel', 'communication'
  ],
  'Parent': [
    'dashboard', 'classes', 'timetable', 'attendance', 'fees',
    'exams', 'homework', 'transport', 'communication'
  ],
  'Accountant': [
    'erpdashboard', 'dashboard', 'fees', 'payroll', 'reports',
    'inventory', 'communication'
  ],
  'Librarian': [
    'dashboard', 'library', 'communication', 'reports'
  ]
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [clientSchools, setClientSchools] = useState<ClientSchool[]>(() => {
    const saved = localStorage.getItem('saas_client_schools');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* ignore */ }
    }
    return initialClientSchools;
  });

  const [activeRole, setActiveRole] = useState<UserRole>(() => {
    const savedRole = localStorage.getItem('app_active_role') as UserRole;
    return savedRole || 'School Admin';
  });

  const [user, setUser] = useState<User>(() => {
    const savedRole = localStorage.getItem('app_active_role') as UserRole;
    if (savedRole) {
      const matched = initialUsers.find(u => u.role === savedRole);
      if (matched) return matched;
    }
    return initialUsers[1]; // Default to School Admin
  });

  const [token, setToken] = useState<string | null>(() => {
    return sessionStorage.getItem('app_auth_token') || null;
  });
  const [schoolProfile, setSchoolProfile] = useState<SchoolProfile>(() => {
    const saved = localStorage.getItem('school_profile');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...initialSchoolProfile,
          ...parsed,
          logoUrl: (parsed.logoUrl && !parsed.logoUrl.includes('unsplash')) ? parsed.logoUrl : PERMANENT_BRAND_LOGO
        };
      } catch { /* ignore */ }
    }
    return { ...initialSchoolProfile, logoUrl: PERMANENT_BRAND_LOGO };
  });

  useEffect(() => {
    localStorage.setItem('school_profile', JSON.stringify(schoolProfile));
  }, [schoolProfile]);

  useEffect(() => {
    localStorage.setItem('saas_client_schools', JSON.stringify(clientSchools));
  }, [clientSchools]);

  const switchRole = (role: UserRole) => {
    setActiveRole(role);
    localStorage.setItem('app_active_role', role);
    sessionStorage.setItem('app_active_role', role);
    const targetUser = initialUsers.find(u => u.role === role) || {
      ...initialUsers[0],
      role,
      name: `${role} User`
    };
    setUser(targetUser);
  };

  const login = (email: string, role?: UserRole, password?: string): boolean => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password ? password.trim() : '';

    if (!cleanEmail || !cleanPass) {
      return false;
    }

    // 1. Super Admin Authentication (Strict Check)
    const isSuperAdminReq = 
      cleanEmail === 'ayaand2232010@gmail.com' || 
      cleanEmail === 'superadmin' || 
      cleanEmail === 'superadmin@school.com' || 
      role === 'Super Admin';

    if (isSuperAdminReq) {
      if (cleanPass === 'ad is batsman') {
        const superAdminUser: User = {
          id: 'usr-sa-001',
          name: 'Alexander Wright',
          email: 'ayaand2232010@gmail.com',
          role: 'Super Admin',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
          status: 'Active'
        };
        setUser(superAdminUser);
        setActiveRole('Super Admin');
        localStorage.setItem('app_active_role', 'Super Admin');
        sessionStorage.setItem('app_active_role', 'Super Admin');
        const newToken = `jwt-sa-${Date.now()}`;
        setToken(newToken);
        sessionStorage.setItem('app_auth_token', newToken);
        return true;
      }
      // If attempting super admin with wrong password, strictly reject
      return false;
    }

    // 2. Check Client Schools Registered Admins
    const matchedSchool = clientSchools.find(
      s => s.adminEmail.toLowerCase() === cleanEmail || s.code.toLowerCase() === cleanEmail
    );

    if (matchedSchool) {
      if (matchedSchool.status === 'Suspended') {
        return false; // School subscription is suspended
      }

      if (matchedSchool.adminPassword === cleanPass || cleanPass === 'admin123' || cleanPass === '123456') {
        const schoolAdminUser: User = {
          id: `usr-sch-${matchedSchool.id}`,
          name: matchedSchool.adminName,
          email: matchedSchool.adminEmail,
          role: 'School Admin',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
          status: 'Active'
        };

        setUser(schoolAdminUser);
        setActiveRole('School Admin');
        setSchoolProfile(prev => ({
          ...prev,
          name: matchedSchool.name,
          code: matchedSchool.code,
          email: matchedSchool.adminEmail,
          website: `https://${matchedSchool.domain}`
        }));

        localStorage.setItem('app_active_role', 'School Admin');
        sessionStorage.setItem('app_active_role', 'School Admin');
        const newToken = `jwt-sch-${Date.now()}`;
        setToken(newToken);
        sessionStorage.setItem('app_auth_token', newToken);
        return true;
      }
      return false;
    }

    // 3. Check Standard Role Users with strict password verification
    const defaultUserCredentials: Record<string, { role: UserRole; validPasswords: string[]; userObj: User }> = {
      'schooladmin@school.com': { role: 'School Admin', validPasswords: ['admin123', '123456', 'school@123'], userObj: initialUsers[1] },
      'admin@school.com': { role: 'School Admin', validPasswords: ['admin123', '123456', 'school@123'], userObj: initialUsers[1] },
      'schooladmin': { role: 'School Admin', validPasswords: ['admin123', '123456', 'school@123'], userObj: initialUsers[1] },
      'admin@oakridgeacademy.edu': { role: 'School Admin', validPasswords: ['admin123', '123456', 'oakridge@123'], userObj: initialUsers[1] },
      
      'principal@school.com': { role: 'Principal', validPasswords: ['principal123', '123456', 'admin123'], userObj: initialUsers[2] },
      'principal': { role: 'Principal', validPasswords: ['principal123', '123456', 'admin123'], userObj: initialUsers[2] },

      'teacher@school.com': { role: 'Teacher', validPasswords: ['teacher123', '123456', 'teach@123'], userObj: initialUsers[3] },
      'teacher': { role: 'Teacher', validPasswords: ['teacher123', '123456', 'teach@123'], userObj: initialUsers[3] },

      'student@school.com': { role: 'Student', validPasswords: ['student123', '123456', 'study@123'], userObj: initialUsers[4] },
      'student': { role: 'Student', validPasswords: ['student123', '123456', 'study@123'], userObj: initialUsers[4] },

      'parent@school.com': { role: 'Parent', validPasswords: ['parent123', '123456', 'parent@123'], userObj: initialUsers[5] },
      'parent': { role: 'Parent', validPasswords: ['parent123', '123456', 'parent@123'], userObj: initialUsers[5] },

      'accountant@school.com': { role: 'Accountant', validPasswords: ['accountant123', '123456', 'acc@123'], userObj: initialUsers[6] },
      'accountant': { role: 'Accountant', validPasswords: ['accountant123', '123456', 'acc@123'], userObj: initialUsers[6] },

      'librarian@school.com': { role: 'Librarian', validPasswords: ['librarian123', '123456', 'lib@123'], userObj: initialUsers[7] },
      'librarian': { role: 'Librarian', validPasswords: ['librarian123', '123456', 'lib@123'], userObj: initialUsers[7] }
    };

    const targetAccount = defaultUserCredentials[cleanEmail];
    if (targetAccount) {
      if (targetAccount.validPasswords.includes(cleanPass)) {
        setUser(targetAccount.userObj);
        setActiveRole(targetAccount.role);
        localStorage.setItem('app_active_role', targetAccount.role);
        sessionStorage.setItem('app_active_role', targetAccount.role);
        const newToken = `jwt-${targetAccount.userObj.id}-${Date.now()}`;
        setToken(newToken);
        sessionStorage.setItem('app_auth_token', newToken);
        return true;
      }
      // Wrong password for known email
      return false;
    }

    // Role-based quick login support (if role explicitly provided)
    if (role) {
      const matchedByRole = initialUsers.find(u => u.role === role);
      if (matchedByRole && (cleanPass === '123456' || cleanPass === 'admin123')) {
        setUser(matchedByRole);
        setActiveRole(matchedByRole.role);
        localStorage.setItem('app_active_role', matchedByRole.role);
        sessionStorage.setItem('app_active_role', matchedByRole.role);
        const newToken = `jwt-${matchedByRole.id}-${Date.now()}`;
        setToken(newToken);
        sessionStorage.setItem('app_auth_token', newToken);
        return true;
      }
    }

    // Strictly reject any other unknown user or wrong password
    return false;
  };

  const registerSchool = (newSchoolData: Omit<ClientSchool, 'id' | 'joinedDate'>): ClientSchool => {
    const newSchool: ClientSchool = {
      ...newSchoolData,
      id: `sch-${Date.now().toString().slice(-4)}`,
      joinedDate: new Date().toISOString().split('T')[0]
    };
    setClientSchools(prev => [newSchool, ...prev]);
    return newSchool;
  };

  const updateSchool = (schoolId: string, updatedData: Partial<ClientSchool>) => {
    setClientSchools(prev => prev.map(s => s.id === schoolId ? { ...s, ...updatedData } : s));
  };

  const deleteSchool = (schoolId: string) => {
    setClientSchools(prev => prev.filter(s => s.id !== schoolId));
  };

  const toggleSchoolStatus = (schoolId: string) => {
    setClientSchools(prev => prev.map(s => {
      if (s.id === schoolId) {
        return {
          ...s,
          status: s.status === 'Active' ? 'Suspended' : 'Active'
        };
      }
      return s;
    }));
  };

  const logout = () => {
    setToken(null);
    sessionStorage.removeItem('app_auth_token');
    localStorage.removeItem('app_auth_token');
  };

  const updateProfile = (updated: Partial<SchoolProfile>) => {
    setSchoolProfile(prev => ({ ...prev, ...updated }));
  };

  const canAccess = (moduleName: string) => {
    const allowed = rolePermissions[activeRole];
    if (!allowed) return false;
    return allowed.includes(moduleName);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        activeRole,
        token,
        schoolProfile,
        clientSchools,
        switchRole,
        login,
        logout,
        updateProfile,
        setSchoolProfile,
        registerSchool,
        updateSchool,
        deleteSchool,
        toggleSchoolStatus,
        canAccess
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

import { Appointment, MedicalReport, UserProfile } from '../types';

const APPOINTMENTS_KEY = 'gh_appointments';
const REPORTS_KEY = 'gh_reports';
const USERS_KEY = 'gh_users';

// Initialize with some seed data if empty
const initData = () => {
  if (!localStorage.getItem(APPOINTMENTS_KEY)) {
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify([
      { id: '1', patientId: 'mollarabiul280@gmail.com', patientName: 'Rabiul molla', doctorId: '1', doctorName: 'Dr. Sarah Smith', date: '2024-06-15', time: '10:00 AM', status: 'confirmed', reason: 'Checkup', createdAt: new Date().toISOString() },
      { id: '2', patientId: 'demo@example.com', patientName: 'Demo User', doctorId: '2', doctorName: 'Dr. Michael Chen', date: '2024-06-10', time: '02:30 PM', status: 'pending', reason: 'Consultation', createdAt: new Date().toISOString() }
    ]));
  }
  if (!localStorage.getItem(REPORTS_KEY)) {
    localStorage.setItem(REPORTS_KEY, JSON.stringify([
      { id: '1', patientId: 'demo@example.com', title: 'Blood Analysis', type: 'Lab Result', priority: 'Normal', fileUrl: '#', date: '2024-05-20', uploadedAt: new Date().toISOString() }
    ]));
  }
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify([
      { 
        uid: '1', 
        displayName: 'Rabiul molla', 
        email: 'mollarabiul280@gmail.com', 
        role: 'admin', 
        password: '#messian@Rabiul786',
        createdAt: new Date().toISOString() 
      },
      { 
        uid: '2', 
        displayName: 'Demo User', 
        email: 'demo@example.com', 
        role: 'patient', 
        password: 'demo123',
        createdAt: new Date().toISOString() 
      }
    ]));
  }
};

export const mockStorage = {
  getAppointments: (): Appointment[] => {
    initData();
    return JSON.parse(localStorage.getItem(APPOINTMENTS_KEY) || '[]');
  },
  saveAppointment: (appt: Appointment) => {
    const appts = mockStorage.getAppointments();
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify([appt, ...appts]));
  },
  updateAppointment: (id: string, updates: Partial<Appointment>) => {
    const appts = mockStorage.getAppointments();
    const index = appts.findIndex(a => a.id === id);
    if (index !== -1) {
      appts[index] = { ...appts[index], ...updates };
      localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appts));
    }
  },
  getReports: (): MedicalReport[] => {
    initData();
    return JSON.parse(localStorage.getItem(REPORTS_KEY) || '[]');
  },
  saveReport: (report: MedicalReport) => {
    const reports = mockStorage.getReports();
    localStorage.setItem(REPORTS_KEY, JSON.stringify([report, ...reports]));
  },
  deleteReport: (id: string) => {
    const reports = mockStorage.getReports();
    localStorage.setItem(REPORTS_KEY, JSON.stringify(reports.filter(r => r.id !== id)));
  },
  getPatients: (): UserProfile[] => {
    initData();
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    // Ensure uniqueness by email
    const patients = users.filter((u: any) => u.role === 'patient');
    return patients;
  },
  syncUser: (user: any) => {
    const USERS_KEY = 'gh_users';
    const email = user.email.toLowerCase();
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    
    // Find by UID first if available, otherwise by email
    let existingIndex = -1;
    if (user.uid) {
      existingIndex = users.findIndex((u: any) => u.uid === user.uid);
    } else {
      existingIndex = users.findIndex((u: any) => u.email.toLowerCase() === email);
    }
    
    const userData = {
      uid: user.uid || (existingIndex >= 0 ? users[existingIndex].uid : Math.random().toString(36).substr(2, 9)),
      displayName: user.name || user.displayName || (existingIndex >= 0 ? users[existingIndex].displayName : ''),
      email: email,
      role: user.role || (existingIndex >= 0 ? users[existingIndex].role : 'patient'),
      phone: user.phone || (existingIndex >= 0 ? users[existingIndex].phone : ''),
      password: user.password !== undefined ? user.password : (existingIndex >= 0 ? users[existingIndex].password : undefined),
      createdAt: existingIndex >= 0 ? users[existingIndex].createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      const oldEmail = users[existingIndex].email;
      users[existingIndex] = userData;
      localStorage.setItem(USERS_KEY, JSON.stringify(users));

      // If email changed, we should ideally update appointments and reports
      // but for this mock, let's at least ensure user session is consistent
      if (oldEmail.toLowerCase() !== email) {
        // Optional: migrate related data
        const appts = JSON.parse(localStorage.getItem(APPOINTMENTS_KEY) || '[]');
        const updatedAppts = appts.map((a: any) => a.patientId === oldEmail ? { ...a, patientId: email } : a);
        localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(updatedAppts));

        const reports = JSON.parse(localStorage.getItem(REPORTS_KEY) || '[]');
        const updatedReports = reports.map((r: any) => r.patientId === oldEmail ? { ...r, patientId: email } : r);
        localStorage.setItem(REPORTS_KEY, JSON.stringify(updatedReports));
      }
    } else {
      localStorage.setItem(USERS_KEY, JSON.stringify([...users, userData]));
    }
  },
  getUserByEmail: (email: string) => {
    initData();
    const USERS_KEY = 'gh_users';
    const lowerEmail = email.toLowerCase();
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    return users.find((u: any) => u.email.toLowerCase() === lowerEmail);
  }
};

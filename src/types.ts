export type UserRole = 'patient' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  phoneNumber?: string;
  createdAt: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  departmentId: string;
  bio: string;
  imageUrl: string;
  availability: {
    days: string[];
    hours: string;
  };
  rating: number;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string;
  imageUrl: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  reason: string;
  cancelReason?: string;
  contactDetails?: string;
  createdAt: string;
}

export interface MedicalReport {
  id: string;
  patientId: string;
  title: string;
  fileUrl: string;
  type: string;
  date: string;
  uploadedAt: string;
  priority?: 'Normal' | 'High' | 'Critical';
}

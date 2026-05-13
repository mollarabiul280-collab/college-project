import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Calendar, 
  Stethoscope, 
  Search, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  Clock,
  User,
  ChevronRight,
  TrendingUp,
  Activity,
  Lock,
  Mail,
  Home,
  Building2,
  LogOut,
  FileText,
  AlertCircle,
  ExternalLink,
  ChevronLeft
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { Appointment, UserProfile, MedicalReport } from '../types';
import { cn } from '../lib/utils';
import { format } from 'date-fns';
import { mockStorage } from '../lib/mockData';

export default function Admin() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');
  
  const [activeTab, setActiveTab] = useState<'Dashboard' | 'Appointments' | 'Patients' | 'Doctors'>('Dashboard');
  
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  
  const [profileData, setProfileData] = useState<any>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', email: '', phone: '' });

  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [appointmentToCancel, setAppointmentToCancel] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  
  const [selectedPatientForRecords, setSelectedPatientForRecords] = useState<UserProfile | null>(null);
  const [patientRecords, setPatientRecords] = useState<MedicalReport[]>([]);
  const [showRecordsModal, setShowRecordsModal] = useState(false);
  
  const [user, setUser] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const u = JSON.parse(storedUser);
      if (u.role === 'admin' || u.email === 'admin@example.com' || u.email === 'mollarabiul280@gmail.com') {
        setUser(u);
        setIsAdmin(true);
        setProfileData(u);
        setEditForm({ 
          name: u.name || u.displayName || '', 
          email: u.email || '', 
          phone: u.phone || '' 
        });
        
        // Load Live Data from mockStorage
        setAppointments(mockStorage.getAppointments());
        setPatients(mockStorage.getPatients());
      }
    }
    setLoading(false);
  }, []);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setError('');
    
    // Mock Admin Login
    setTimeout(() => {
      const isAdmin = (email === 'admin@example.com' && password === 'admin123') || 
                      (email === 'mollarabiul280@gmail.com' && password === '#messian@Rabiul786');
      
      if (isAdmin) {
        const adminUser = { 
          email, 
          name: email === 'mollarabiul280@gmail.com' ? 'Rabiul molla' : 'System Admin', 
          role: 'admin' 
        };
        localStorage.setItem('user', JSON.stringify(adminUser));
        setUser(adminUser);
        setIsAdmin(true);
        setProfileData(adminUser);
        
        // Ensure data is loaded from mockStorage
        setAppointments(mockStorage.getAppointments());
        setPatients(mockStorage.getPatients());
      } else {
        setError('Invalid admin credentials.');
      }
      setLoginLoading(false);
    }, 1000);
  };

  const updateStatus = (id: string, status: string) => {
    if (status === 'cancelled') {
      setAppointmentToCancel(id);
      setCancelReason('');
      setCancelModalOpen(true);
      return;
    }
    mockStorage.updateAppointment(id, { status: status as any });
    setAppointments(mockStorage.getAppointments());
  };

  const handleConfirmCancel = () => {
    if (!appointmentToCancel || !cancelReason.trim()) return;
    mockStorage.updateAppointment(appointmentToCancel, { status: 'cancelled', cancelReason });
    setAppointments(mockStorage.getAppointments());
    setCancelModalOpen(false);
    setAppointmentToCancel(null);
    setCancelReason('');
  };

  const handleViewRecords = (patient: UserProfile) => {
    const allReports = mockStorage.getReports();
    const filteredReports = allReports.filter(r => r.patientId === patient.email);
    setPatientRecords(filteredReports);
    setSelectedPatientForRecords(patient);
    setShowRecordsModal(true);
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    const updatedUser = { 
      ...user, 
      name: editForm.name,
      displayName: editForm.name,
      email: editForm.email,
      phone: editForm.phone 
    };
    
    // Update local storage session
    setUser(updatedUser);
    setProfileData(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    
    // Sync with mock database
    mockStorage.syncUser(updatedUser);
    
    setEditingProfile(false);
    
    // Refresh to update any displayed stats or lists based on email
    if (user.email !== updatedUser.email) {
      window.location.reload();
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('user');
    setIsAdmin(false);
    setUser(null);
    navigate('/login');
  };

  const filteredAppts = appointments.filter(a => filter === 'all' || a.status === filter);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-main">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-main px-4">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-border-main">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="text-primary w-8 h-8" />
            </div>
            <h1 className="text-2xl font-serif font-bold text-primary">Admin Portal</h1>
            <p className="text-sm text-text-secondary mt-1">Authorized personnel only</p>
          </div>
          
          <form onSubmit={handleAdminLogin} className="space-y-4">
            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100 flex items-center gap-2">
                <XCircle size={16} /> {error}
              </div>
            )}
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Admin Email"
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
            </div>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
            </div>
            
            <button
              type="submit"
              disabled={loginLoading}
              className="w-full bg-primary text-white py-3 rounded-xl font-medium hover:bg-secondary transition-all shadow-md mt-6"
            >
              {loginLoading ? 'Authenticating...' : 'Access System'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-main flex">
      {/* Error Banner */}
      {fetchError && (
        <div className="fixed top-0 left-0 right-0 z-[200] bg-red-600 text-white px-4 py-3 text-center text-sm font-bold flex items-center justify-center gap-2">
          <XCircle size={18} />
          {fetchError}
          <button onClick={() => window.location.reload()} className="underline ml-4 hover:no-underline">Retry Now</button>
        </div>
      )}
      {/* Cancel Modal */}
      {cancelModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl border border-border-main">
            <h3 className="text-xl font-bold font-serif text-primary mb-2">Cancel Appointment</h3>
            <p className="text-sm text-text-secondary mb-4">Please provide a reason for cancelling this appointment.</p>
            <textarea
              className="w-full p-4 border border-border-main rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all resize-none min-h-[100px] mb-4"
              placeholder="e.g. Doctor is unavailable"
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
            />
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => {
                  setCancelModalOpen(false);
                  setAppointmentToCancel(null);
                  setCancelReason('');
                }}
                className="px-4 py-2 font-medium text-text-secondary hover:text-primary transition-colors"
                >
                Close
              </button>
              <button
                disabled={!cancelReason.trim()}
                onClick={handleConfirmCancel}
                className="px-6 py-2 bg-red-500 text-white font-medium rounded-xl hover:bg-red-600 disabled:opacity-50 transition-all shadow-sm"
              >
                Confirm Cancellation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-72 bg-primary flex-col py-10 px-6 fixed h-full shadow-2xl">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="bg-accent p-2 rounded-lg">
            <Activity size={24} className="text-primary" />
          </div>
          <span className="text-xl font-serif font-bold text-white tracking-wide">GreenFlow Admin</span>
        </div>

        <nav className="space-y-1 flex-1">
          {[
            { name: 'Dashboard', icon: <TrendingUp size={20} /> },
            { name: 'Appointments', icon: <Calendar size={20} /> },
            { name: 'Patients', icon: <Users size={20} /> },
            { name: 'Doctors', icon: <Stethoscope size={20} /> },
          ].map(item => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name as any)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-sm",
                activeTab === item.name ? "bg-sidebar-hover text-white font-bold" : "text-[#8BA79F] hover:text-white hover:bg-white/5"
              )}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </nav>
        
        <div className="mt-8 mb-6 space-y-1 border-t border-white/10 pt-6">
          <Link
            to="/"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-sm text-[#8BA79F] hover:text-white hover:bg-white/5"
          >
            <Home size={20} />
            Home Page
          </Link>
          <Link
            to="/departments"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-sm text-[#8BA79F] hover:text-white hover:bg-white/5"
          >
            <Building2 size={20} />
            Departments
          </Link>
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-sm text-[#8BA79F] hover:text-white hover:bg-white/5"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
        
        <div className="p-4 bg-sidebar-hover rounded-2xl border border-white/5">
          <p className="text-[10px] uppercase font-bold text-[#8BA79F] mb-1">System Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="text-xs text-white font-medium">All systems normal</span>
          </div>
        </div>
      </aside>

      <main className="flex-1 lg:ml-72 p-6 md:p-12">
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl font-serif font-bold text-primary mb-1">Clinic Management</h1>
            <p className="text-text-secondary text-sm">Real-time overview of your medical facility.</p>
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            <button
              onClick={() => setShowProfile(true)}
              className="px-6 py-3 bg-white border border-border-main text-text-primary rounded-xl font-bold hover:bg-bg-main transition-all flex items-center gap-2"
            >
              <User size={18} />
              Profile
            </button>
            <div className="flex bg-white p-1 rounded-xl shadow-sm border border-border-main">
              {['all', 'pending', 'confirmed', 'cancelled'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={cn(
                  "px-6 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                  filter === f ? "bg-primary text-white" : "text-text-secondary hover:text-primary"
                )}
              >
                {f}
              </button>
            ))}
            </div>
          </div>
        </header>

        {activeTab === 'Dashboard' && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { 
                  label: 'Active Patients', 
                  val: patients.length, 
                  sub: 'Registered in system',
                  icon: <Users size={24} />,
                  color: 'text-blue-600',
                  bg: 'bg-blue-50',
                  border: 'border-blue-100'
                },
                { 
                  label: 'Total Appointments', 
                  val: appointments.length, 
                  sub: 'Total bookings processed',
                  icon: <Calendar size={24} />,
                  color: 'text-emerald-600',
                  bg: 'bg-emerald-50',
                  border: 'border-emerald-100'
                },
                { 
                  label: 'Pending Bookings', 
                  val: appointments.filter(a => a.status === 'pending').length, 
                  sub: 'Awaiting administrator review',
                  icon: <Clock size={24} />,
                  color: 'text-amber-600',
                  bg: 'bg-amber-50',
                  border: 'border-amber-100'
                },
              ].map((stat) => (
                <motion.div 
                  key={stat.label} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "p-8 rounded-[2rem] shadow-sm border transition-all hover:shadow-md",
                    "bg-white",
                    stat.border
                  )}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className={cn("p-3 rounded-2xl", stat.bg, stat.color)}>
                      {stat.icon}
                    </div>
                    <div className="text-[10px] font-bold text-text-secondary uppercase tracking-[0.2em]">
                      Live Overview
                    </div>
                  </div>
                  <div>
                    <div className="text-4xl font-serif font-bold text-primary mb-1">{stat.val}</div>
                    <div className="text-sm font-bold text-slate-800 mb-1">{stat.label}</div>
                    <div className="text-[10px] text-text-secondary italic">{stat.sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Recent Appointments Table */}
            <div className="bg-white rounded-3xl shadow-sm border border-border-main overflow-hidden">
              <div className="px-10 py-6 border-b border-border-main">
                <h3 className="text-lg font-bold text-primary">Appointment Requests</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-bg-main/50 border-b border-border-main">
                      <th className="px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary">Patient</th>
                      <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary">Contact</th>
                      <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary">Provider</th>
                      <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary">Schedule</th>
                      <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary">Status</th>
                      <th className="px-10 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-main">
                    {filteredAppts.map((appt) => (
                      <tr key={appt.id} className="hover:bg-bg-main/30 transition-colors">
                        <td className="px-10 py-5">
                          <div className="font-bold text-text-primary text-sm">{appt.patientName}</div>
                          <div className="text-[10px] text-text-secondary">UID: {appt.patientId.slice(0, 8)}</div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="text-sm text-text-secondary">{appt.contactDetails || '-'}</div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="text-sm font-medium text-text-primary">{appt.doctorName}</div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="text-xs font-bold text-primary">{format(new Date(appt.date), 'MMM d, yyyy')}</div>
                          <div className="text-[10px] text-text-secondary uppercase">{appt.time}</div>
                        </td>
                        <td className="px-6 py-5">
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border",
                            appt.status === 'confirmed' ? "text-primary bg-primary/10 border-primary/20" :
                            appt.status === 'cancelled' ? "text-red-600 bg-red-50 border-red-100" :
                            "bg-white text-accent border-accent/20"
                          )}>
                            {appt.status}
                          </span>
                        </td>
                        <td className="px-10 py-5">
                          <div className="flex gap-2">
                            {appt.status === 'pending' && (
                              <button
                                onClick={() => updateStatus(appt.id, 'confirmed')}
                                className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-lg hover:bg-sidebar-hover transition-all"
                              >
                                <CheckCircle2 size={16} />
                              </button>
                            )}
                            {(appt.status === 'pending' || appt.status === 'confirmed') && (
                              <button
                                onClick={() => updateStatus(appt.id, 'cancelled')}
                                className="w-8 h-8 flex items-center justify-center bg-white border border-border-main text-red-500 rounded-lg hover:bg-red-50 transition-all"
                              >
                                <XCircle size={16} />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {(activeTab === 'Appointments' || activeTab === 'Patients') && (
          <div className="bg-white rounded-3xl shadow-sm border border-border-main p-10">
            <h3 className="text-xl font-serif font-bold text-primary mb-6">
              {activeTab === 'Appointments' ? 'Complete Appointment Registry' : 'Patient Management'}
            </h3>
            <div className="space-y-4">
              {activeTab === 'Appointments' ? (
                appointments.map(appt => (
                  <div key={appt.id} className="p-6 bg-bg-main border border-border-main rounded-2xl flex justify-between items-center">
                    <div>
                      <p className="font-bold text-primary">{appt.patientName}</p>
                      <p className="text-xs text-text-secondary">with {appt.doctorName} on {appt.date}</p>
                    </div>
                    <span className="px-4 py-1 bg-white border border-border-main rounded-full text-[10px] font-bold uppercase">
                      {appt.status}
                    </span>
                  </div>
                ))
              ) : (
                patients.map(p => (
                  <div key={p.uid} className="p-6 bg-bg-main border border-border-main rounded-2xl flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-primary font-bold">
                        {p.displayName?.[0] || 'U'}
                      </div>
                      <div>
                        <p className="font-bold text-primary">{p.displayName}</p>
                        <p className="text-xs text-text-secondary">{p.email}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleViewRecords(p)}
                      className="px-4 py-2 border border-border-main rounded-xl text-xs font-bold hover:bg-white transition-all text-primary"
                    >
                      View Records
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'Doctors' && (
          <div className="bg-white rounded-3xl shadow-sm border border-border-main p-10 text-center">
             <Stethoscope className="mx-auto text-primary mb-4" size={48} />
             <h3 className="text-xl font-serif font-bold text-primary mb-2">Provider Registry</h3>
             <p className="text-text-secondary text-sm">Doctor management is currently read-only in this demo.</p>
          </div>
        )}
      </main>

      {/* Patient Records Modal */}
      {showRecordsModal && selectedPatientForRecords && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setShowRecordsModal(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-2xl bg-white rounded-[2.5rem] p-10 shadow-2xl max-h-[85vh] overflow-hidden flex flex-col"
          >
            <div className="mb-8 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-primary font-bold">
                    {selectedPatientForRecords.displayName?.[0] || 'U'}
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-slate-900">{selectedPatientForRecords.displayName}</h3>
                    <p className="text-slate-500 text-xs">{selectedPatientForRecords.email}</p>
                  </div>
                </div>
                <p className="text-slate-500 text-sm">Medical Records & Reports History</p>
              </div>
              <button 
                onClick={() => setShowRecordsModal(false)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <XCircle size={24} className="text-slate-400" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
              {patientRecords.length === 0 ? (
                <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                  <FileText className="mx-auto text-slate-300 mb-4" size={48} />
                  <p className="text-slate-500 font-medium">No records found for this patient.</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Status: Empty Registry</p>
                </div>
              ) : (
                patientRecords.map((report) => (
                  <div key={report.id} className="p-6 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between group hover:border-primary/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                        <FileText size={24} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">{report.title}</h4>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{report.type}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                          <span className="text-[10px] text-slate-400">{format(new Date(report.date), 'MMM d, yyyy')}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      {report.priority && (
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider border",
                          report.priority === 'Critical' ? "text-red-600 bg-red-50 border-red-100" :
                          report.priority === 'High' ? "text-amber-600 bg-amber-50 border-amber-100" :
                          "text-emerald-600 bg-emerald-50 border-emerald-100"
                        )}>
                          {report.priority}
                        </span>
                      )}
                      <a 
                        href={report.fileUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-3 bg-white border border-slate-200 text-slate-400 rounded-xl hover:text-primary hover:border-primary transition-all shadow-sm"
                        title="View Document"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 italic text-slate-400 text-[10px] text-center">
              Confidential Medical Data • HIPAA Compliant Access
            </div>
          </motion.div>
        </div>
      )}

      {/* Admin Profile Modal */}
      {showProfile && profileData && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => { setShowProfile(false); setEditingProfile(false); }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl"
          >
            <div className="mb-6 flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-1">Admin Profile</h3>
                <p className="text-slate-500 text-sm">System Administrator Portal.</p>
              </div>
              <button 
                onClick={() => { setShowProfile(false); setEditingProfile(false); }}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <XCircle size={24} className="text-slate-400" />
              </button>
            </div>
            
            {!editingProfile ? (
              <div className="space-y-6">
                {/* Admin Activity Summary */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-primary text-white rounded-2xl">
                    <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest mb-1">Total Patients</p>
                    <p className="text-2xl font-bold">{patients.length}</p>
                  </div>
                  <div className="p-4 bg-sidebar-hover text-white rounded-2xl">
                    <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest mb-1">Total Bookings</p>
                    <p className="text-2xl font-bold">{appointments.length}</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                  <p className="text-sm font-semibold text-slate-500 mb-1">Administrator</p>
                  <p className="font-bold text-slate-900 text-lg">{profileData.name || 'Admin'}</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                  <p className="text-sm font-semibold text-slate-500 mb-1">Email</p>
                  <p className="font-bold text-slate-900 text-lg break-all">{profileData.email}</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                  <p className="text-sm font-semibold text-slate-500 mb-1">Access Level</p>
                  <p className="font-bold text-primary text-lg">Full System Access</p>
                </div>
                
                <div className="pt-4 flex flex-col gap-3">
                  <button
                    onClick={() => {
                      setEditForm({ 
                        name: profileData.name || profileData.displayName || '', 
                        email: profileData.email || '', 
                        phone: profileData.phone || '' 
                      });
                      setEditingProfile(true);
                    }}
                    className="w-full py-4 bg-primary text-white rounded-2xl font-bold hover:bg-sidebar-hover transition-all"
                  >
                    Edit Admin Details
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="w-full py-4 bg-red-50 text-red-600 rounded-2xl font-bold hover:bg-red-100 border border-red-100 transition-all font-serif"
                  >
                    System Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Display Name</label>
                  <input
                    type="text"
                    required
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Email</label>
                  <input
                    type="email"
                    required
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Contact Phone</label>
                  <input
                    type="tel"
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingProfile(false)}
                    className="flex-1 py-4 bg-slate-100 text-slate-700 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold hover:bg-sidebar-hover transition-all"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}

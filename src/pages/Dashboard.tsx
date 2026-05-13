import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  FileText, 
  Plus, 
  Clock, 
  User, 
  Upload, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  LogOut,
  ChevronRight,
  Eye,
  Trash2,
  Flag,
  Download,
  DownloadCloud
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Appointment, MedicalReport } from '../types';
import { cn } from '../lib/utils';
import { format } from 'date-fns';
import { mockStorage } from '../lib/mockData';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [reports, setReports] = useState<MedicalReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [showViewer, setShowViewer] = useState(false);
  const [selectedReport, setSelectedReport] = useState<MedicalReport | null>(null);
  
  const [reportTitle, setReportTitle] = useState('');
  const [reportType, setReportType] = useState('Lab Result');
  const [reportDate, setReportDate] = useState(new Date().toISOString().split('T')[0]);
  const [reportPriority, setReportPriority] = useState<'Normal' | 'High' | 'Critical'>('Normal');
  const [reportFile, setReportFile] = useState<File | null>(null);
  
  const [profileData, setProfileData] = useState<any>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', email: '', phone: '' });

  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
    } else {
      const u = JSON.parse(storedUser);
      if (u.role === 'admin') {
        navigate('/admin');
        return;
      }
      setUser(u);
      setProfileData(u);
      setEditForm({ 
        name: u.name || u.displayName || '', 
        email: u.email || '', 
        phone: u.phone || '' 
      });
      
      // Load user-specific data from mockStorage
      const userAppts = mockStorage.getAppointments().filter(a => a.patientId === u.email);
      setAppointments(userAppts);

      const userReports = mockStorage.getReports().filter(r => r.patientId === u.email);
      setReports(userReports);
      
      setLoading(false);
    }
  }, [navigate]);

  const handleReportUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !reportFile) return;

    setUploading(true);
    
    const reader = new FileReader();
    reader.onloadend = () => {
      const fileUrl = reader.result as string;
      
      const newReport: MedicalReport = {
        id: Math.random().toString(36).substr(2, 9),
        patientId: user.email,
        title: reportTitle,
        type: reportType,
        priority: reportPriority,
        fileUrl: fileUrl,
        date: reportDate,
        uploadedAt: new Date().toISOString()
      };
      
      mockStorage.saveReport(newReport);
      setReports([newReport, ...reports]);
      setShowUpload(false);
      setReportTitle('');
      setReportPriority('Normal');
      setReportDate(new Date().toISOString().split('T')[0]);
      setReportFile(null);
      setUploading(false);
    };

    reader.onerror = () => {
      setFetchError('Failed to read file. Please try again.');
      setUploading(false);
    };

    reader.readAsDataURL(reportFile);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'pending': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'cancelled': return 'text-red-600 bg-red-50 border-red-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle2 size={14} />;
      case 'pending': return <Clock size={14} />;
      case 'cancelled': return <XCircle size={14} />;
      default: return <AlertCircle size={14} />;
    }
  };

  const viewReport = (report: MedicalReport) => {
    setSelectedReport(report);
    setShowViewer(true);
  };

  const handleDeleteReport = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    mockStorage.deleteReport(id);
    setReports(reports.filter(r => r.id !== id));
  };

  const openUploadModal = () => {
    setReportTitle('');
    setReportType('Lab Result');
    setReportDate(new Date().toISOString().split('T')[0]);
    setReportPriority('Normal');
    setReportFile(null);
    setShowUpload(true);
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setUploading(true);
    
    // Simulate API delay
    setTimeout(() => {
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
      setUploading(false);
      
      // If email changed, we might need a refresh or just notify success
      if (user.email !== updatedUser.email) {
        window.location.reload(); // Hard reload to refresh all filters/queries based on email
      }
    }, 500);
  };

  const handleDeleteAccount = () => {
    if (!user) return;
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-main pb-12">
      {/* Error Banner */}
      {fetchError && (
        <div className="bg-red-500 text-white px-4 py-3 text-center text-sm font-bold flex items-center justify-center gap-2">
          <AlertCircle size={18} />
          {fetchError}
          <button onClick={() => window.location.reload()} className="underline ml-4 hover:no-underline">Retry Now</button>
        </div>
      )}
      {/* Dashboard Header */}
      <div className="bg-white border-b border-border-main py-8 px-4 sm:px-6 lg:px-8 mb-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl font-serif font-bold text-primary mb-1">
              Welcome back, {(profileData?.name || user?.displayName || '').split(' ')[0]}
            </h1>
            <p className="text-text-secondary text-sm">You have {appointments.length} recent activity records.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setShowProfile(true)}
              className="px-6 py-3 bg-white border border-border-main text-text-primary rounded-xl font-bold hover:bg-bg-main transition-all flex items-center gap-2"
            >
              <User size={18} />
              Profile
            </button>
            <button
              onClick={openUploadModal}
              className="px-6 py-3 bg-white border border-border-main text-text-primary rounded-xl font-bold hover:bg-bg-main transition-all flex items-center gap-2"
            >
              <Upload size={18} />
              Upload Report
            </button>
            <button
              onClick={() => navigate('/doctors')}
              className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-sidebar-hover transition-all flex items-center gap-2 shadow-lg shadow-primary/10"
            >
              <Plus size={18} />
              New Appointment
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8">
        {/* Dashboard Stats */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: 'Upcoming', val: appointments.filter(a => a.status === 'confirmed').length.toString().padStart(2, '0'), sub: 'Next 7 days' },
              { label: 'Reports', val: reports.length.toString().padStart(2, '0'), sub: 'Digital copies' },
              { label: 'Messages', val: '05', sub: 'Unread primary' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white p-6 rounded-3xl border border-border-main shadow-sm">
                <p className="text-[10px] uppercase tracking-widest text-text-secondary font-bold mb-2">{stat.label}</p>
                <p className="text-4xl font-light text-primary">{stat.val}</p>
                <p className="text-[10px] text-text-secondary mt-1">{stat.sub}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-border-main overflow-hidden shadow-sm">
            <div className="px-8 py-6 border-b border-border-main flex justify-between items-center">
              <h2 className="font-bold text-primary">Recent Appointments</h2>
              <button className="text-primary text-sm font-semibold hover:underline">View All</button>
            </div>
            <div className="divide-y divide-border-main">
              {appointments.length > 0 ? (
                appointments.map((appt) => (
                  <div key={appt.id} className="flex items-center justify-between p-6 hover:bg-bg-main/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-white rounded-xl flex flex-col items-center justify-center border border-border-main">
                        <span className="text-[9px] uppercase font-bold text-text-secondary">{format(new Date(appt.date), 'MMM')}</span>
                        <span className="text-lg font-bold text-primary leading-none">{format(new Date(appt.date), 'd')}</span>
                      </div>
                      <div>
                        <p className="font-bold text-sm text-text-primary">{appt.doctorName}</p>
                        <p className="text-[11px] text-text-secondary">{appt.reason || 'General Consultation'}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={cn(
                        "px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-wider",
                        appt.status === 'confirmed' ? "bg-primary/10 text-primary" : 
                        appt.status === 'cancelled' ? "bg-red-50 text-red-600 border border-red-100" :
                        "bg-border-main text-text-secondary"
                      )}>
                        {appt.status}
                      </span>
                      <p className="text-[11px] text-text-secondary mt-1">{appt.time}</p>
                      {appt.status === 'cancelled' && appt.cancelReason && (
                        <p className="text-[10px] text-red-500 mt-1 max-w-[150px] truncate ml-auto" title={appt.cancelReason}>
                          Reason: {appt.cancelReason}
                        </p>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-text-secondary italic text-sm">No activity found.</div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Action Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-primary rounded-3xl p-8 text-white shadow-xl shadow-primary/10">
            <h3 className="text-lg font-bold mb-6">Health Snapshot</h3>
            <div className="space-y-6">
              <div className="p-4 bg-sidebar-hover rounded-2xl border border-white/5">
                <p className="text-[10px] uppercase font-bold opacity-60 mb-1">Blood Type</p>
                <p className="text-lg font-bold">O Positive</p>
              </div>
              <div className="p-4 bg-sidebar-hover rounded-2xl border border-white/5">
                <p className="text-[10px] uppercase font-bold opacity-60 mb-1">Primary Physician</p>
                <p className="text-lg font-bold">Dr. Sarah Smith</p>
              </div>
              <button 
                onClick={() => navigate('/doctors')}
                className="w-full bg-accent hover:bg-accent-hover text-text-primary font-bold py-4 rounded-2xl shadow-lg transition-all mt-4"
              >
                Find Specialists
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-border-main">
            <h3 className="text-sm font-bold text-primary mb-4">Reports Overview</h3>
            <div className="space-y-3">
              {reports.slice(0, 5).map(report => (
                <div 
                  key={report.id} 
                  onClick={() => viewReport(report)}
                  className="flex items-center gap-3 p-3 bg-bg-main rounded-xl border border-border-main cursor-pointer hover:border-accent group transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all relative">
                    <FileText size={16} />
                    {report.priority && report.priority !== 'Normal' && (
                      <div className={cn(
                        "absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white",
                        report.priority === 'Critical' ? "bg-red-500" : "bg-amber-500"
                      )} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold truncate text-text-primary">{report.title}</p>
                    <div className="flex items-center gap-2">
                       <p className="text-[10px] text-text-secondary">{format(new Date(report.date), 'PP')}</p>
                       {report.priority && report.priority !== 'Normal' && (
                         <span className={cn(
                           "text-[8px] px-1.5 py-0.5 rounded-full font-bold uppercase",
                           report.priority === 'Critical' ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-600"
                         )}>
                           {report.priority}
                         </span>
                       )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={(e) => handleDeleteReport(e, report.id)}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-100 sm:opacity-0 group-hover:opacity-100"
                      title="Delete report"
                    >
                      <Trash2 size={14} />
                    </button>
                    <div className="text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye size={14} />
                    </div>
                  </div>
                </div>
              ))}
              {reports.length === 0 && <p className="text-[11px] text-text-secondary italic">No reports yet.</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Upload Report Modal */}
      {showUpload && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setShowUpload(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-md bg-white rounded-[2.5rem] p-10 shadow-2xl"
          >
            <div className="mb-6 flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-1">Upload Report</h3>
                <p className="text-slate-500 text-sm">Add digital copies of your medical records.</p>
              </div>
              <button 
                onClick={() => setShowUpload(false)}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <XCircle size={24} className="text-slate-400" />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
              <form onSubmit={handleReportUpload} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Report Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Annual Blood Test 2024"
                    value={reportTitle}
                    onChange={(e) => setReportTitle(e.target.value)}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Report Date</label>
                    <input
                      type="date"
                      required
                      value={reportDate}
                      onChange={(e) => setReportDate(e.target.value)}
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Importance</label>
                    <select
                      value={reportPriority}
                      onChange={(e) => setReportPriority(e.target.value as any)}
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value="Normal">Normal</option>
                      <option value="High">High Priority</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Report Type</label>
                  <select
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option>Lab Result</option>
                    <option>X-Ray / MRI</option>
                    <option>Prescription</option>
                    <option>Insurance</option>
                  </select>
                </div>
                <label className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center bg-slate-50 group hover:border-emerald-300 transition-colors cursor-pointer block">
                  <input 
                    type="file" 
                    className="hidden" 
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setReportFile(e.target.files[0]);
                      }
                    }}
                  />
                  <Upload className="mx-auto text-slate-300 mb-1 group-hover:text-emerald-500 transition-colors" size={24} />
                  <p className="text-[10px] text-slate-400">
                    {reportFile ? reportFile.name : 'Select report file (PDF, JPG up to 10MB)'}
                  </p>
                </label>
                <button
                  type="submit"
                  disabled={uploading || !reportFile}
                  className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 disabled:opacity-50 mt-2"
                >
                  {uploading ? 'Uploading...' : 'Save Report'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}

      {/* Report Viewer Modal */}
      {showViewer && selectedReport && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
            onClick={() => setShowViewer(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-5xl h-[85vh] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white z-10">
              <div className="flex-1">
                <h3 className="text-xl font-serif font-bold text-slate-900">{selectedReport.title}</h3>
                <p className="text-slate-500 text-sm">{selectedReport.type} • {format(new Date(selectedReport.date), 'PP')}</p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={selectedReport.fileUrl}
                  download={`report-${selectedReport.title.replace(/\s+/g, '-').toLowerCase()}`}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl font-bold text-sm hover:bg-emerald-100 transition-all"
                >
                  <Download size={18} />
                  Download
                </a>
                <button 
                  onClick={() => setShowViewer(false)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <XCircle size={24} className="text-slate-400" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 bg-slate-100 p-4 overflow-auto flex items-center justify-center">
              {selectedReport.fileUrl.startsWith('data:application/pdf') ? (
                <iframe 
                  src={selectedReport.fileUrl} 
                  className="w-full h-full rounded-xl shadow-inner border-0"
                  title="PDF Viewer"
                />
              ) : selectedReport.fileUrl.startsWith('data:image') ? (
                <img 
                  src={selectedReport.fileUrl} 
                  alt="Report content" 
                  className="max-w-full max-h-full object-contain shadow-xl rounded-lg"
                />
              ) : (
                <div className="text-center p-12">
                   <AlertCircle size={48} className="mx-auto text-amber-500 mb-4" />
                   <p className="text-slate-600 font-medium">Preview not available for this file type.</p>
                   <a 
                    href={selectedReport.fileUrl} 
                    download={`report-${selectedReport.id}`}
                    className="mt-4 inline-block px-6 py-2 bg-primary text-white rounded-xl font-bold"
                   >
                    Download File
                   </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
      {/* Profile Modal */}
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
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-1">Your Profile</h3>
                <p className="text-slate-500 text-sm">Manage your personal information.</p>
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
                {/* Activity Summary */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                    <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Total Bookings</p>
                    <p className="text-2xl font-bold text-emerald-900">{appointments.length}</p>
                  </div>
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl">
                    <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-1">My Reports</p>
                    <p className="text-2xl font-bold text-blue-900">{reports.length}</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                  <p className="text-sm font-semibold text-slate-500 mb-1">Name</p>
                  <p className="font-bold text-slate-900 text-lg">{profileData.name || 'Not set'}</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                  <p className="text-sm font-semibold text-slate-500 mb-1">Email</p>
                  <p className="font-bold text-slate-900 text-lg break-all">{profileData.email || 'Not set'}</p>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                  <p className="text-sm font-semibold text-slate-500 mb-1">Phone</p>
                  <p className="font-bold text-slate-900 text-lg">{profileData.phone || 'Not set'}</p>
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
                    Edit Profile
                  </button>
                  <button
                    onClick={handleDeleteAccount}
                    className="w-full py-4 bg-red-50 text-red-600 rounded-2xl font-bold hover:bg-red-100 border border-red-100 transition-all"
                  >
                    Delete Account
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Name</label>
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
                  <label className="text-sm font-semibold text-slate-700">Phone</label>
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
                    disabled={uploading}
                    className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold hover:bg-sidebar-hover transition-all disabled:opacity-50"
                  >
                    {uploading ? 'Saving...' : 'Save'}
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

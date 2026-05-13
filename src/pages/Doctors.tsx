import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Star, Calendar, Clock, MapPin, ChevronRight, X } from 'lucide-react';
import { DOCTORS, DEPARTMENTS } from '../constants';
import { Doctor } from '../types';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { mockStorage } from '../lib/mockData';

export default function Doctors() {
  const [searchParams] = useSearchParams();
  const initialDept = searchParams.get('dept') || 'all';
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState(initialDept);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [contactDetails, setContactDetails] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [errorMsg, setErrorMsg] = useState('');

  const navigate = useNavigate();

  const filteredDoctors = DOCTORS.filter(doc => {
    const searchLower = searchTerm.toLowerCase().trim();
    if (!searchLower) return selectedDept === 'all' || doc.departmentId === selectedDept;

    // Day name mapping for better search experience
    const dayMapping: Record<string, string> = {
      'monday': 'mon', 'tuesday': 'tue', 'wednesday': 'wed', 
      'thursday': 'thu', 'friday': 'fri', 'saturday': 'sat', 'sunday': 'sun'
    };
    
    const normalizedSearch = dayMapping[searchLower] || searchLower;
    const deptName = DEPARTMENTS.find(d => d.id === doc.departmentId)?.name.toLowerCase() || '';
    
    const matchesSearch = doc.name.toLowerCase().includes(searchLower) || 
                         doc.specialization.toLowerCase().includes(searchLower) ||
                         doc.bio.toLowerCase().includes(searchLower) ||
                         deptName.includes(searchLower) ||
                         doc.availability.hours.toLowerCase().includes(searchLower) ||
                         doc.availability.days.some(day => {
                           const dayLower = day.toLowerCase();
                           return dayLower.includes(normalizedSearch) || normalizedSearch.includes(dayLower);
                         });
    const matchesDept = selectedDept === 'all' || doc.departmentId === selectedDept;
    return matchesSearch && matchesDept;
  });

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    
    // Mock booking
    setTimeout(() => {
      const user = JSON.parse(storedUser);
      mockStorage.saveAppointment({
        id: Math.random().toString(36).substr(2, 9),
        patientId: user.email,
        patientName: user.name || user.displayName,
        doctorId: selectedDoctor?.id || '',
        doctorName: selectedDoctor?.name || 'Unknown Doctor',
        date: bookingDate,
        time: bookingTime,
        status: 'pending',
        reason: reason || '',
        contactDetails: contactDetails || '',
        createdAt: new Date().toISOString()
      });

      setSuccess(true);
      setTimeout(() => {
        setShowBooking(false);
        setSuccess(false);
        setSelectedDoctor(null);
        navigate('/dashboard');
      }, 1500);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-bg-main min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-16 text-center">
          <h1 className="text-5xl font-serif font-bold text-primary mb-4 italic">Medical Specialists</h1>
          <p className="text-text-secondary max-w-2xl mx-auto font-sans tracking-wide">Expert care tailored to your specific health needs.</p>
        </header>

        {/* Filters */}
        <div className="bg-white p-4 rounded-3xl border border-border-main flex flex-col md:flex-row gap-4 mb-12">
          <div className="flex-1 relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors" size={20} />
            <input
              type="text"
              placeholder="Search by name, specialty, or availability..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-bg-main border border-border-main rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all font-sans"
            />
          </div>
          <div className="md:w-64 relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-bg-main border border-border-main rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/10 appearance-none font-sans font-bold text-primary text-xs uppercase tracking-widest"
            >
              <option value="all">All Departments</option>
              {DEPARTMENTS.map(dept => (
                <option key={dept.id} value={dept.id}>{dept.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doc, i) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-3xl overflow-hidden border border-border-main flex flex-col hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-bg-main">
                  <img
                    src={doc.imageUrl}
                    alt={doc.name}
                    className="w-full h-full object-cover object-center transition-all duration-700 transform group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 text-[10px] font-bold text-primary border border-border-main uppercase tracking-widest">
                    <Star size={12} fill="currentColor" />
                    {doc.rating}
                  </div>
                </div>
                <div className="p-8 flex flex-1 flex-col">
                  <div className="mb-6">
                    <h3 className="text-2xl font-serif font-bold text-primary mb-1 group-hover:italic transition-all">{doc.name}</h3>
                    <div className="text-accent font-bold text-[10px] uppercase tracking-widest flex items-center gap-2">
                      <div className="w-4 h-px bg-accent"></div>
                      {doc.specialization}
                    </div>
                  </div>
                  <p className="text-text-secondary text-sm mb-8 line-clamp-3 leading-relaxed flex-1 font-sans">
                    {doc.bio}
                  </p>
                  <div className="space-y-4 mb-10 pt-6 border-t border-border-main">
                    <div className="flex items-center gap-3 text-xs font-bold text-text-secondary uppercase tracking-widest">
                      <Calendar size={16} className="text-accent" />
                      <span>{doc.availability.days.join(', ')}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-bold text-text-secondary uppercase tracking-widest">
                      <Clock size={16} className="text-accent" />
                      <span>{doc.availability.hours}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedDoctor(doc);
                      setShowBooking(true);
                      setErrorMsg('');
                    }}
                    className="w-full py-5 bg-primary text-white rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-sidebar-hover transition-all flex items-center justify-center gap-2 group"
                  >
                    Book Visit
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-20 rounded-[3rem] border border-border-main text-center">
            <div className="w-16 h-16 bg-bg-main rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Search className="text-text-secondary" size={32} />
            </div>
            <h3 className="text-2xl font-serif font-bold text-primary mb-2">No doctors found</h3>
            <p className="text-text-secondary">Try adjusting your search or filter keywords.</p>
            <button 
              onClick={() => {setSearchTerm(''); setSelectedDept('all');}}
              className="mt-6 text-accent font-bold text-[10px] uppercase tracking-widest"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {showBooking && selectedDoctor && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setShowBooking(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-lg bg-white rounded-[2.5rem] p-10 shadow-2xl overflow-y-auto max-h-[90vh]"
          >
            {success ? (
              <div className="text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Calendar size={40} />
                </motion.div>
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">Booking Confirmed!</h3>
                <p className="text-slate-500">Redirecting to your dashboard...</p>
              </div>
            ) : (
              <>
                <button
                  onClick={() => setShowBooking(false)}
                  className="absolute top-8 right-8 text-slate-400 hover:text-slate-600"
                >
                  <X />
                </button>
                <div className="mb-8">
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mb-1">Book Appointment</h3>
                  <p className="text-slate-500">With {selectedDoctor.name}</p>
                </div>
                {errorMsg && (
                  <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-semibold border border-red-100">
                    {errorMsg}
                  </div>
                )}
                <form onSubmit={handleBookAppointment} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Preferred Date</label>
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Preferred Time</label>
                      <input
                        type="time"
                        required
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Contact Details</label>
                    <input
                      type="text"
                      required
                      placeholder="Email or Phone Number"
                      value={contactDetails}
                      onChange={(e) => setContactDetails(e.target.value)}
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Reason for Visit</label>
                    <textarea
                      rows={3}
                      placeholder="Symptoms or health concerns..."
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 shadow-xl shadow-emerald-500/20"
                  >
                    {loading ? 'Processing...' : 'Book Appointment'}
                    {!loading && <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}

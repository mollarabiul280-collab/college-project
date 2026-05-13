import React from 'react';
import { HeartPulse, Github, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#1A2E26] pt-20 pb-10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-accent p-2 rounded-lg text-primary">
                <HeartPulse size={24} />
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight">GreenHealth</span>
            </Link>
            <p className="text-[#8BA79F] leading-relaxed">
              Providing world-class healthcare since 1999. Our mission is to enhance lives through excellence in patient care, research, and education.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#8BA79F] hover:bg-accent hover:text-primary hover:border-accent transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 font-serif">Quick Links</h4>
            <ul className="space-y-4 text-[#8BA79F]">
              {['Home', 'Departments', 'Doctors', 'Bookings', 'Patient Portal', 'Contact'].map(link => (
                <li key={link}>
                  <Link 
                    to={link === 'Contact' ? '/#contact' : `/${link.toLowerCase().replace(' ', '-')}`} 
                    className="hover:text-accent transition-colors flex items-center gap-2 group"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 font-serif">Departments</h4>
            <ul className="space-y-4 text-slate-400">
              {['Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dermatology'].map(dept => (
                <li key={dept}>
                  <Link to={`/departments`} className="hover:text-emerald-400 transition-colors">
                    {dept}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 font-serif">Contact Info</h4>
            <ul className="space-y-6 text-slate-400">
              <li className="flex gap-4">
                <MapPin className="text-emerald-500 shrink-0" size={20} />
                <span className="text-sm">123 Emerald Street, Medical District, Health City, 54321</span>
              </li>
              <li className="flex gap-4">
                <Phone className="text-emerald-500 shrink-0" size={20} />
                <span className="text-sm">+1 (555) 000-HEALTH</span>
              </li>
              <li className="flex gap-4">
                <Mail className="text-emerald-500 shrink-0" size={20} />
                <span className="text-sm">support@greenhealth.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 text-center text-slate-500 text-xs">
          <p>&copy; {new Date().getFullYear()} GreenHealth Medical Center. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

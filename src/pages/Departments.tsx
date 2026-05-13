import React from 'react';
import { DEPARTMENTS } from '../constants';
import { motion } from 'motion/react';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Departments() {
  return (
    <div className="bg-bg-main min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-20 text-center max-w-3xl mx-auto">
          <span className="text-accent font-bold tracking-[0.2em] uppercase text-[10px] mb-4 block">Medical Excellence</span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-6 tracking-tight italic">Our Clinical Units</h1>
          <p className="text-text-secondary text-lg font-sans leading-relaxed">Pioneering treatments delivered with compassion and precision.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {DEPARTMENTS.map((dept, i) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group grid md:grid-cols-2 bg-white rounded-[2.5rem] overflow-hidden border border-border-main hover:shadow-2xl transition-all duration-700"
            >
              <div className="h-64 md:h-full overflow-hidden">
                <img
                  src={dept.imageUrl}
                  alt={dept.name}
                  className="w-full h-full object-cover transition-transform duration-700 transform group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-10 flex flex-col justify-center">
                <h3 className="text-3xl font-serif font-bold text-primary mb-4 group-hover:italic transition-all">{dept.name}</h3>
                <p className="text-text-secondary mb-8 leading-relaxed font-sans text-sm">
                  {dept.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {['Specialized Care', '24/7 Service'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-bg-main text-primary text-[9px] font-bold uppercase tracking-widest rounded-full border border-border-main">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/doctors?dept=${dept.id}`}
                  className="inline-flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-[0.2em] group/link hover:gap-4 transition-all"
                >
                  Meet Specialists
                  <ArrowRight className="group-hover/link:translate-x-1 transition-transform" size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      {/* Emergency CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-24 bg-medical-green p-12 md:p-20 rounded-[4rem] text-white text-center relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl -mr-48 -mt-48 animate-pulse"></div>
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Need Immediate Attention?</h2>
          <p className="text-emerald-100 text-lg max-w-2xl mx-auto mb-10">
            Our Emergency Department is open 24/7. If you are experiencing a medical emergency, please call 911 or visit our ER immediately.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:911" className="px-10 py-5 bg-white text-emerald-900 rounded-full font-bold hover:bg-emerald-50 transition-all shadow-2xl">
              Call Emergency Services
            </a>
            <Link to="/doctors" className="px-10 py-5 bg-emerald-700 text-white border border-emerald-600 rounded-full font-bold hover:bg-emerald-600 transition-all">
              Book Appointment
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
);
}

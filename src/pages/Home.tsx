import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Clock, Award, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DEPARTMENTS } from '../constants';

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000"
            alt="Modern Hospital"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A2E26]/95 via-[#1A2E26]/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-lg bg-accent/20 text-accent text-sm font-bold mb-6 tracking-widest uppercase">
              Trust in Excellence
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-[1.1] mb-8">
              Advanced Healthcare, <br />
              <span className="text-accent">Centered on You.</span>
            </h1>
            <p className="text-xl text-white/70 mb-10 leading-relaxed font-light">
              Welcome to GreenHealth Medical Center, where world-class medical expertise meets patient-centered care. 
              Book your consultation today with our leading specialists.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/doctors"
                className="px-8 py-4 bg-accent text-primary rounded-xl font-bold hover:bg-accent-hover transition-all flex items-center gap-2 group shadow-xl shadow-accent/20"
              >
                Book Appointment
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </Link>
              <Link
                to="/departments"
                className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-xl font-bold hover:bg-white/20 transition-all backdrop-blur-md"
              >
                Explore Departments
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {[
            { label: 'Specialists', val: '150+', icon: <Users /> },
            { label: 'Patient Satisfaction', val: '99%', icon: <Award /> },
            { label: 'Years of Experience', val: '25+', icon: <ShieldCheck /> },
            { label: '24/7 Support', val: 'ER', icon: <Clock /> },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-border-main flex flex-col items-center text-center gap-2"
            >
              <div className="text-primary mb-2 opacity-60">{stat.icon}</div>
              <div className="text-3xl font-bold font-serif text-primary">{stat.val}</div>
              <div className="text-[10px] text-text-secondary font-bold uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Departments Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-end mb-12">
          <div className="max-w-xl">
            <h2 className="text-4xl font-serif font-bold text-primary mb-4 italic">Specialized Units</h2>
            <p className="text-text-secondary">We offer a wide range of specialized medical services to ensure comprehensive care for every patient.</p>
          </div>
          <Link to="/departments" className="text-primary font-bold text-[10px] uppercase tracking-widest hover:text-accent transition-colors hidden sm:flex items-center gap-2">
            View All Units <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DEPARTMENTS.slice(0, 4).map((dept, i) => (
            <motion.div
              key={dept.id}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-3xl overflow-hidden border border-border-main hover:shadow-2xl transition-all duration-500"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={dept.imageUrl}
                  alt={dept.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="p-8">
                <div className="text-accent font-bold text-[9px] uppercase tracking-widest mb-2 flex items-center gap-2">
                  <div className="w-4 h-px bg-accent"></div>
                  Center of Excellence
                </div>
                <h3 className="text-xl font-serif font-bold text-primary mb-3 group-hover:italic transition-all">{dept.name}</h3>
                <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">{dept.description}</p>
                <Link to="/doctors" className="mt-4 flex items-center gap-2 text-[10px] font-bold text-primary hover:text-accent transition-colors uppercase tracking-widest">
                  Find Specialists <ArrowRight size={12} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-primary py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-8 leading-tight italic">Clinical Care <br /><span className="text-accent underline decoration-white/20 underline-offset-8">Beyond Measure</span></h2>
              <div className="space-y-8">
                {[
                  { title: 'Advanced Technology', desc: 'State-of-the-art diagnostic and surgical equipment for precise treatment.' },
                  { title: 'Global Expertise', desc: 'Our doctors are trained globally and bring world-class medical practices.' },
                  { title: 'Patient Comfort', desc: 'Luxury facilities designed to provide a calm and healing environment.' },
                ].map((item, i) => (
                  <div key={item.title} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-accent font-bold border border-white/10">
                      0{i + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-white/60 text-sm leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden rotate-3 scale-95 shadow-2xl border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=1200"
                  alt="Modern Lab"
                  className="w-full h-full object-cover transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 aspect-square w-64 rounded-3xl overflow-hidden -rotate-3 border-8 border-primary shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800"
                  alt="Surgery"
                  className="w-full h-full object-cover transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-white rounded-[3rem] border border-border-main overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 md:p-20 bg-bg-main relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
              <div className="relative z-10">
                <span className="text-accent font-bold tracking-[0.2em] uppercase text-[10px] mb-4 block">Get in Touch</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 tracking-tight italic">How can we <br /><span className="text-accent underline decoration-primary/10 underline-offset-8">help you</span> today?</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-accent shadow-sm">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">Global Standards</h4>
                      <p className="text-xs text-text-secondary">ISO Certified Healthcare Provider</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-accent shadow-sm">
                      <Clock size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">24/7 Availability</h4>
                      <p className="text-xs text-text-secondary">Emergency services always open</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-12 md:p-20">
              <form 
                action="https://formspree.io/f/xwvywyqy" 
                method="POST"
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest pl-1">Your Name</label>
                    <input 
                      type="text" 
                      name="name" 
                      required
                      placeholder="John Doe"
                      className="w-full px-6 py-4 bg-bg-main border border-border-main rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all font-sans"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest pl-1">Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      required
                      placeholder="john@example.com"
                      className="w-full px-6 py-4 bg-bg-main border border-border-main rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all font-sans"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest pl-1">Message</label>
                  <textarea 
                    name="message" 
                    required
                    rows={4}
                    placeholder="How can we assist you?"
                    className="w-full px-6 py-4 bg-bg-main border border-border-main rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all font-sans resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-5 bg-primary text-white rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-sidebar-hover transition-all flex items-center justify-center gap-2 group shadow-xl shadow-primary/20"
                >
                  Send Message
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={14} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { HeartPulse, ArrowRight, User, Lock, Mail, CheckCircle2 } from 'lucide-react';
import { mockStorage } from '../lib/mockData';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [passwordResetSent, setPasswordResetSent] = useState(false);
  const [showResetForm, setShowResetForm] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    repeatPassword: '',
    displayName: '',
  });

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError('');

    // Mock implementation
    setTimeout(() => {
      const user = { email: 'demo@example.com', name: 'Demo User', role: 'patient' };
      localStorage.setItem('user', JSON.stringify(user));
      mockStorage.syncUser(user);
      navigate('/dashboard');
      setLoading(false);
    }, 1000);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.email.trim()) {
      setError('Please enter your email address to get a reset link.');
      return;
    }
    
    const targetEmail = formData.email.trim();
    const existingUser = mockStorage.getUserByEmail(targetEmail);
    
    if (!existingUser && targetEmail !== 'demo@example.com') {
      setError('No account found with this email address.');
      return;
    }

    setLoading(true);
    setError('');
    
    // Mock implementation
    setTimeout(() => {
      setResetEmail(targetEmail);
      setPasswordResetSent(true);
      setLoading(false);
    }, 1000);
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    setError('');

    setTimeout(() => {
      const existingUser = mockStorage.getUserByEmail(resetEmail);
      if (existingUser) {
        mockStorage.syncUser({ ...existingUser, password: newPassword });
      } else if (resetEmail === 'demo@example.com') {
        mockStorage.syncUser({ email: resetEmail, name: 'Demo User', role: 'patient', password: newPassword });
      }
      
      setIsForgotPassword(false);
      setPasswordResetSent(false);
      setShowResetForm(false);
      setIsLogin(true);
      setError('');
      setLoading(false);
      alert('Password updated successfully! You can now sign in with your new password.');
    }, 1000);
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const targetEmail = formData.email.trim();

    // Mock implementation
    setTimeout(() => {
      if (isLogin) {
        const isAdmin = (targetEmail === 'admin@example.com' && formData.password === 'admin123') || 
                        (targetEmail === 'mollarabiul280@gmail.com' && formData.password === '#messian@Rabiul786');
        
        if (isAdmin) {
          const user = { 
            email: targetEmail, 
            name: targetEmail === 'mollarabiul280@gmail.com' ? 'Rabiul molla' : 'Admin User', 
            role: 'admin' 
          };
          localStorage.setItem('user', JSON.stringify(user));
          mockStorage.syncUser(user);
          navigate('/admin');
        } else {
          // Check for existing user in mock storage
          const existingUser = mockStorage.getUserByEmail(targetEmail);
          
          if (existingUser) {
            // Verify password
            if (existingUser.password === formData.password) {
              const user = { 
                email: existingUser.email, 
                name: existingUser.displayName, 
                role: existingUser.role 
              };
              localStorage.setItem('user', JSON.stringify(user));
              navigate('/dashboard');
            } else {
              setError('Incorrect password. Please try again.');
              setLoading(false);
              return;
            }
          } else {
            // New user (or generic demo fallback)
            // If they are logging in but don't exist, we should probably check if it's the demo account
            if (targetEmail === 'demo@example.com' && formData.password === 'demo123') {
               const user = { email: targetEmail, name: 'Demo User', role: 'patient' };
               localStorage.setItem('user', JSON.stringify(user));
               mockStorage.syncUser({ ...user, password: 'demo123' });
               navigate('/dashboard');
            } else {
               setError('User not found. Please sign up first.');
               setLoading(false);
               return;
            }
          }
        }
      } else {
        if (formData.password !== formData.repeatPassword) {
          setError('Passwords do not match.');
          setLoading(false);
          return;
        }
        const user = { email: targetEmail, name: formData.displayName, role: 'patient' };
        localStorage.setItem('user', JSON.stringify(user));
        mockStorage.syncUser({ ...user, password: formData.password });
        navigate('/dashboard');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] grid lg:grid-cols-2">
      <div className="hidden lg:flex relative bg-primary items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2000"
            alt="Medical Tech"
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/80 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-md text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="bg-accent p-2 rounded-lg text-primary">
              <HeartPulse size={32} />
            </div>
            <span className="text-3xl font-serif font-bold">GreenHealth</span>
          </motion.div>
          <h2 className="text-4xl font-serif font-bold mb-6">Manage Your Health <br />With Confidence</h2>
          <p className="text-white/60 text-lg leading-relaxed mb-8">
            Join thousands of patients who trust GreenHealth for their medical needs. Secure appointments and personal health records at your fingertips.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center p-8 bg-bg-main overflow-y-auto">
        <motion.div
          layout
          className="w-full max-w-md bg-white p-10 rounded-[2.5rem] shadow-sm border border-border-main"
        >
          {isForgotPassword ? (
            passwordResetSent ? (
              showResetForm ? (
                <>
                  <div className="text-center mb-10">
                    <h3 className="text-3xl font-serif font-bold text-primary mb-2">
                      Set New Password
                    </h3>
                    <p className="text-text-secondary text-sm">
                      Enter a new password for <span className="font-semibold">{resetEmail}</span>
                    </p>
                  </div>

                  {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-600 text-xs rounded-xl border border-red-100 font-medium text-center">
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleUpdatePassword} className="space-y-4">
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/40" size={18} />
                      <input
                        type="password"
                        placeholder="New Password"
                        required
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-bg-main border border-border-main rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                      />
                    </div>

                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/40" size={18} />
                      <input
                        type="password"
                        placeholder="Confirm New Password"
                        required
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 bg-bg-main border border-border-main rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-primary hover:bg-sidebar-hover text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 group disabled:opacity-50 mt-6"
                    >
                      {loading ? 'Updating...' : 'Update Password'}
                      {!loading && <CheckCircle2 className="group-hover:scale-110 transition-transform" size={18} />}
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center mb-10">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <Mail size={32} />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                    Check your email
                  </h3>
                  <p className="text-text-secondary text-base leading-relaxed mb-8">
                    We sent a password change link to <span className="font-semibold text-primary">{resetEmail}</span>.
                  </p>
                  
                  <div className="space-y-4">
                    <button
                      onClick={() => setShowResetForm(true)}
                      className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                    >
                      Open Reset Link (Simulated)
                    </button>
                    
                    <button
                      onClick={() => {
                        setIsForgotPassword(false);
                        setPasswordResetSent(false);
                        setShowResetForm(false);
                        setError('');
                      }}
                      className="w-full py-4 bg-primary hover:bg-sidebar-hover text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                    >
                      Back to Sign In
                    </button>
                  </div>
                </div>
              )
            ) : (
              <>
                <div className="text-center mb-10">
                  <h3 className="text-3xl font-serif font-bold text-primary mb-2">
                    Reset Password
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Enter your email to receive a password reset link.
                  </p>
                </div>

                {error && (
                  <div className="mb-6 p-4 bg-red-50 text-red-600 text-xs rounded-xl border border-red-100 font-medium text-center">
                    {error}
                  </div>
                )}

                <form onSubmit={handleResetPassword} className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/40" size={18} />
                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-12 pr-4 py-3.5 bg-bg-main border border-border-main rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-primary hover:bg-sidebar-hover text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 group disabled:opacity-50 mt-6"
                  >
                    {loading ? 'Sending...' : 'Get Reset Link'}
                    {!loading && <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />}
                  </button>
                </form>

                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setIsForgotPassword(false);
                      setShowResetForm(false);
                      setError('');
                    }}
                    className="text-primary font-bold hover:text-sidebar-hover transition-colors text-sm"
                  >
                    Back to Sign In
                  </button>
                </div>
              </>
            )
          ) : (
            <>
              <div className="text-center mb-10">
            <h3 className="text-3xl font-serif font-bold text-primary mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h3>
            <p className="text-text-secondary text-sm">
              {isLogin ? 'Sign in to access your dashboard' : 'Register for patient portal access'}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 text-xs rounded-xl border border-red-100 font-medium text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleEmailAuth} className="space-y-4">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-4 overflow-hidden"
                >
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/40" size={18} />
                    <input
                      type="text"
                      placeholder="Full Name"
                      required={!isLogin}
                      value={formData.displayName}
                      onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                      className="w-full pl-12 pr-4 py-3.5 bg-bg-main border border-border-main rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/40" size={18} />
              <input
                type="email"
                placeholder="Email Address"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-12 pr-4 py-3.5 bg-bg-main border border-border-main rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/40" size={18} />
              <input
                type="password"
                placeholder="Password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-12 pr-4 py-3.5 bg-bg-main border border-border-main rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
              />
            </div>
            
            {isLogin && (
              <div className="flex justify-end mt-2 mb-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsForgotPassword(true);
                    setError('');
                  }}
                  className="text-xs font-semibold text-primary hover:text-sidebar-hover transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-4 overflow-hidden mt-4"
                >
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/40" size={18} />
                    <input
                      type="password"
                      placeholder="Repeat Password"
                      required={!isLogin}
                      value={formData.repeatPassword}
                      onChange={(e) => setFormData({ ...formData, repeatPassword: e.target.value })}
                      className="w-full pl-12 pr-4 py-3.5 bg-bg-main border border-border-main rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-primary hover:bg-sidebar-hover text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 group disabled:opacity-50 mt-6"
            >
              {loading ? 'Processing...' : isLogin ? 'Sign In with Email' : 'Create Account'}
              {!loading && <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-border-main"></div>
            <span className="text-xs text-text-secondary font-medium uppercase tracking-widest">or</span>
            <div className="flex-1 h-px bg-border-main"></div>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full py-4 bg-accent hover:bg-accent-hover text-text-primary rounded-xl font-bold transition-all flex items-center justify-center gap-3 group disabled:opacity-50 mt-6 shadow-lg shadow-accent/10"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 bg-white rounded-full p-0.5" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              <path d="M1 1h22v22H1z" fill="none"/>
            </svg>
            Continue with Google
          </button>

          <div className="mt-8 text-center border-t border-border-main pt-6">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-text-secondary hover:text-primary text-sm font-bold transition-colors"
            >
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </button>
          </div>
          </>
          )}
        </motion.div>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect, createContext, useContext, useCallback } from 'react';

const AuthContext = createContext(null);
export function useAuth() { return useContext(AuthContext); }

const STORAGE_KEY = '1tax_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authModal, setAuthModal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setUser(JSON.parse(stored));
    } catch {}
    setLoading(false);
  }, []);

  const login = useCallback((userData) => {
    const u = { ...userData, avatar: userData.name?.[0]?.toUpperCase() || 'U', loggedInAt: new Date().toISOString() };
    console.log('%c[1Tax] USER SESSION STARTED', 'color:#e87a24;font-weight:bold');
    console.log({ name: u.name, email: u.email, phone: u.phone, avatar: u.avatar, loggedInAt: u.loggedInAt });
    setUser(u);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    setAuthModal(null);
  }, []);

  const logout = useCallback(() => {
    console.log('%c[1Tax] USER LOGGED OUT', 'color:#f43f5e;font-weight:bold');
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const requireAuth = useCallback((callback) => {
    if (user) callback?.(); else setAuthModal('login');
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, login, logout, authModal, setAuthModal, requireAuth, loading }}>
      {children}
      <AuthModal />
    </AuthContext.Provider>
  );
}

const MOCK_USERS = [
  { email: 'demo@1tax.in', password: 'demo123', name: 'Demo User', phone: '9876543210' },
  { email: 'test@1tax.in', password: 'test123', name: 'Test User', phone: '9988776655' },
];

function AuthModal() {
  const { authModal, setAuthModal, login } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Sync mode when modal opens
  useEffect(() => {
    if (authModal) { setMode(authModal); }
    setErrors({});
    setForm({ name: '', email: '', phone: '', password: '', confirm: '' });
    setSuccessMsg('');
    setShowPass(false);
    setShowConfirm(false);
  }, [authModal]);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (authModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [authModal]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') setAuthModal(null); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [setAuthModal]);

  if (!authModal) return null;

  const validate = () => {
    const e = {};
    if (mode === 'signup' && !form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email';
    if (mode === 'signup' && !form.phone.trim()) e.phone = 'Phone is required';
    else if (mode === 'signup' && !/^\d{10}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter 10-digit phone';
    if (mode !== 'forgot') {
      if (!form.password) e.password = 'Password is required';
      else if (form.password.length < 6) e.password = 'Min. 6 characters';
    }
    if (mode === 'signup' && form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true); setErrors({});
    setTimeout(() => {
      if (mode === 'login') {
        // Check mock users + any previously signed-up users stored in localStorage
        const stored = JSON.parse(localStorage.getItem('1tax_registered_users') || '[]');
        const allUsers = [...MOCK_USERS, ...stored];
        const found = allUsers.find(u => u.email === form.email && u.password === form.password);
        if (found) {
          console.log('%c[1Tax] LOGIN SUCCESS', 'color:#e87a24;font-weight:bold;font-size:13px');
          console.table({ name: found.name, email: found.email, phone: found.phone, loginTime: new Date().toLocaleString() });
          login({ name: found.name, email: found.email, phone: found.phone });
        } else {
          setErrors({ general: 'Invalid email or password. Try demo@1tax.in / demo123' });
          setSubmitting(false);
        }
      } else if (mode === 'signup') {
        // Save new user to localStorage registry so they can login later
        const stored = JSON.parse(localStorage.getItem('1tax_registered_users') || '[]');
        const exists = stored.find(u => u.email === form.email);
        if (!exists) {
          stored.push({ name: form.name, email: form.email, phone: form.phone, password: form.password });
          localStorage.setItem('1tax_registered_users', JSON.stringify(stored));
        }
        console.log('%c[1Tax] SIGNUP SUCCESS', 'color:#22c55e;font-weight:bold;font-size:13px');
        console.table({ name: form.name, email: form.email, phone: form.phone, passwordLength: form.password.length, signupTime: new Date().toLocaleString() });
        login({ name: form.name, email: form.email, phone: form.phone });
      } else {
        console.log('%c[1Tax] PASSWORD RESET', 'color:#3b82f6;font-weight:bold;font-size:13px', { email: form.email });
        setSuccessMsg(`Reset link sent to ${form.email}`); setSubmitting(false);
      }
    }, 900);
  };

  const set = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors(er => { const c = { ...er }; delete c[field]; return c; });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      style={{ animation: 'authFadeIn .18s ease forwards' }}>
      {/* Backdrop — click to close */}
      <div className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm" onClick={() => setAuthModal(null)} />

      {/* ── Modal card — centered, max-width, scrollable ── */}
      <div
        className="relative z-10 w-full bg-white shadow-2xl overflow-hidden flex flex-col"
        style={{
          maxWidth: mode === 'signup' ? '860px' : '440px',
          maxHeight: '92vh',
          borderRadius: '20px',
          animation: 'authSlideUp .22s cubic-bezier(.16,1,.3,1) forwards',
        }}
      >
        {mode === 'signup' ? <SignupPanel set={set} form={form} errors={errors} submitting={submitting} showPass={showPass} setShowPass={setShowPass} showConfirm={showConfirm} setShowConfirm={setShowConfirm} handleSubmit={handleSubmit} setMode={setMode} setAuthModal={setAuthModal} login={login} successMsg={successMsg} /> : <LoginPanel set={set} form={form} errors={errors} submitting={submitting} showPass={showPass} setShowPass={setShowPass} handleSubmit={handleSubmit} setMode={setMode} setAuthModal={setAuthModal} login={login} mode={mode} successMsg={successMsg} />}
      </div>

      <style>{`
        @keyframes authFadeIn  { from { opacity:0 }                                         to { opacity:1 } }
        @keyframes authSlideUp { from { opacity:0; transform:translateY(20px) scale(.98) }  to { opacity:1; transform:translateY(0) scale(1) } }
      `}</style>
    </div>
  );
}

// ── LOGO SVG ─────────────────────────────────────────────────────────────────
function Logo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="4 0 152 116" className="w-20 h-9" overflow="visible">
      <text x="10" y="82" fontFamily="Georgia,serif" fontWeight="900" fontSize="72" fill="#2b3e45">1</text>
      <path d="M 52 24 L 88 24 L 82 34 L 76 34 L 74 40 L 66 40 L 64 34 L 58 34 Z" fill="#e87a24"/>
      <path d="M 66 40 L 74 40 L 76 60 L 80 84 L 70 96 L 60 84 L 64 60 Z" fill="#e87a24"/>
      <text x="86" y="82" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="42" fill="#2b3e45">a</text>
      <text x="110" y="82" fontFamily="Arial,sans-serif" fontWeight="800" fontSize="42" fill="#e87a24">x</text>
    </svg>
  );
}

// ── EYE TOGGLE ────────────────────────────────────────────────────────────────
function EyeBtn({ show, toggle }) {
  return (
    <button type="button" onClick={toggle}
      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors p-1">
      {show
        ? <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/></svg>
        : <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>}
    </button>
  );
}

// ── INPUT FIELD COMPONENT ─────────────────────────────────────────────────────
function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-rose-500 font-medium">{error}</p>}
    </div>
  );
}

// ── LOGIN PANEL (kept close to original design) ───────────────────────────────
function LoginPanel({ set, form, errors, submitting, showPass, setShowPass, handleSubmit, setMode, setAuthModal, login, mode, successMsg }) {
  const inputCls = (err) =>
    `w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none transition-all ${err ? 'border-rose-300 bg-rose-50 focus:border-rose-400' : 'border-slate-200 bg-slate-50 focus:border-[#e87a24] focus:bg-white'}`;

  return (
    <div className="overflow-y-auto">
      <div className="h-1 w-full bg-gradient-to-r from-[#e87a24] via-[#f59e0b] to-[#2b3e45]" />
      <div className="px-8 py-7">
        {/* Close */}
        <button onClick={() => setAuthModal(null)}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 z-10">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>

        <div className="flex items-center gap-2 mb-5">
          <Logo />
          <span className="text-xs font-bold text-slate-400 border-l border-slate-200 pl-2">Sign In</span>
        </div>

        <h2 className="text-2xl font-black text-slate-900 mb-1">Welcome back</h2>
        <p className="text-sm text-slate-500 mb-6">Sign in to access your dashboard and services.</p>

        {/* Google only */}
        <button type="button"
          onClick={() => login({ name: 'Google User', email: 'user@gmail.com', phone: '' })}
          className="w-full flex items-center justify-center gap-3 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-slate-700 transition-all mb-4">
          <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Continue with Google
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="flex-1 h-px bg-slate-100" />
          <span className="text-xs text-slate-400 font-medium">or with email</span>
          <div className="flex-1 h-px bg-slate-100" />
        </div>

        {errors.general && (
          <div className="mb-4 px-4 py-3 bg-rose-50 border border-rose-100 rounded-xl text-xs text-rose-700 font-semibold flex items-center gap-2">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
            {errors.general}
          </div>
        )}

        {mode === 'forgot' && successMsg && (
          <div className="mb-4 px-4 py-3 bg-emerald-50 border border-emerald-100 rounded-xl text-xs text-emerald-700 font-semibold">{successMsg}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {mode !== 'forgot' ? (
            <>
              <Field label="Email Address *" error={errors.email}>
                <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className={inputCls(errors.email)} />
              </Field>
              <Field label="Password *" error={errors.password}>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} value={form.password} onChange={set('password')} placeholder="Your password" className={inputCls(errors.password) + ' pr-11'} />
                  <EyeBtn show={showPass} toggle={() => setShowPass(v => !v)} />
                </div>
                <div className="flex justify-end mt-1">
                  <button type="button" onClick={() => setMode('forgot')} className="text-xs font-semibold text-[#e87a24] hover:underline">Forgot password?</button>
                </div>
              </Field>
            </>
          ) : (
            <Field label="Email Address *" error={errors.email}>
              <input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className={inputCls(errors.email)} />
            </Field>
          )}

          <button type="submit" disabled={submitting}
            className="w-full py-3.5 rounded-xl bg-[#e87a24] hover:bg-[#c45e0e] disabled:bg-slate-300 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-200 transition-all mt-1">
            {submitting
              ? <><svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>{mode === 'forgot' ? 'Sending...' : 'Signing in...'}</>
              : <>{mode === 'forgot' ? 'Send Reset Link' : 'Sign In'}<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></>}
          </button>
        </form>

        <div className="mt-4 text-center text-sm">
          {mode !== 'forgot'
            ? <p className="text-slate-500">Don&apos;t have an account? <button onClick={() => setMode('signup')} className="font-bold text-[#e87a24] hover:underline">Sign up free</button></p>
            : <button onClick={() => setMode('login')} className="text-slate-500 hover:text-slate-700 font-medium">&larr; Back to Sign In</button>}
        </div>

        <div className="mt-4 flex items-center justify-center gap-5 pt-4 border-t border-slate-100">
          {['SSL Secured', '10K+ Users', 'Instant Access'].map(b => (
            <span key={b} className="text-[10px] text-slate-400 font-semibold">{b}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── SIGNUP PANEL — two-column premium design ──────────────────────────────────
function SignupPanel({ set, form, errors, submitting, showPass, setShowPass, showConfirm, setShowConfirm, handleSubmit, setMode, setAuthModal, login, successMsg }) {
  const inputCls = (err) =>
    `w-full px-4 py-3.5 rounded-xl border text-sm font-medium focus:outline-none transition-all shadow-sm ${err ? 'border-rose-300 bg-rose-50 focus:border-rose-400 focus:ring-2 focus:ring-rose-100' : 'border-slate-200 bg-white focus:border-[#e87a24] focus:ring-2 focus:ring-orange-100'}`;

  return (
    <div className="flex flex-col md:flex-row overflow-hidden" style={{ maxHeight: '92vh' }}>

      {/* ── LEFT decorative panel ── */}
      <div className="hidden md:flex flex-col justify-between w-80 flex-shrink-0 p-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #1a2a30 0%, #2b3e45 50%, #1c3040 100%)' }}>
        {/* Blobs */}
        <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, #e87a24, transparent)' }}/>
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #f59e0b, transparent)' }}/>

        <div className="relative z-10">
          <Logo />
          <div className="mt-8">
            <h3 className="text-white font-black text-2xl leading-tight mb-3">Start your legal journey today</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Join 10,000+ businesses that trust 1 Tax for compliance, registration, and growth.</p>
          </div>
          <div className="mt-8 space-y-4">
            {[
              { icon: 'Co', label: 'Company Registration', desc: 'From Rs. 1,999' },
              { icon: 'TM', label: 'Trademark Filing',     desc: 'Protect your brand' },
              { icon: 'GST', label: 'GST & ITR Filing',   desc: 'Expert CA support' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#e87a24]/20 border border-[#e87a24]/30 flex items-center justify-center text-[10px] font-black text-[#e87a24] flex-shrink-0">{item.icon}</div>
                <div>
                  <p className="text-white text-xs font-bold">{item.label}</p>
                  <p className="text-slate-500 text-[11px]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-6 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <div className="flex -space-x-2">
              {['R','A','P','M'].map((l,i) => (
                <div key={i} className="w-6 h-6 rounded-full border-2 border-slate-800 flex items-center justify-center text-[9px] font-black text-white" style={{ background: ['#e87a24','#3b82f6','#22c55e','#8b5cf6'][i] }}>{l}</div>
              ))}
            </div>
            <p className="text-slate-400 text-[11px] font-medium">10,000+ happy businesses</p>
          </div>
          <div className="flex gap-1 mt-1">
            {[1,2,3,4,5].map(s => <span key={s} className="text-[#f59e0b] text-xs">★</span>)}
            <span className="text-slate-400 text-[11px] ml-1">4.9/5 rating</span>
          </div>
        </div>
      </div>

      {/* ── RIGHT form panel ── */}
      <div className="flex-1 overflow-y-auto">
        <div className="h-1 w-full bg-gradient-to-r from-[#e87a24] via-[#f59e0b] to-[#2b3e45]" />
        <div className="px-7 py-7">
          {/* Close */}
          <button onClick={() => setAuthModal(null)}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 z-10">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>

          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-5 md:hidden">
            <Logo />
          </div>

          <h2 className="text-2xl font-black text-slate-900 mb-1">Create your account</h2>
          <p className="text-sm text-slate-500 mb-6">Get started for free. No credit card required.</p>

          {/* Google only */}
          <button type="button"
            onClick={() => login({ name: 'Google User', email: 'user@gmail.com', phone: '' })}
            className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-sm font-semibold text-slate-700 transition-all shadow-sm mb-5">
            <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-slate-100" />
            <span className="text-xs text-slate-400 font-medium">or fill in your details</span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>

          {errors.general && (
            <div className="mb-4 px-4 py-3 bg-rose-50 border border-rose-100 rounded-xl text-xs text-rose-700 font-semibold flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Full Name *" error={errors.name}>
                <input type="text" value={form.name} onChange={set('name')} placeholder="Mukul Sharma" className={inputCls(errors.name)} />
              </Field>
              <Field label="Email Address *" error={errors.email}>
                <input type="email" value={form.email} onChange={set('email')} placeholder="info@1tax.in" className={inputCls(errors.email)} />
              </Field>
              <Field label="Phone Number *" error={errors.phone}>
                <div className="flex gap-2">
                  <span className="flex items-center px-3 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 flex-shrink-0 shadow-sm">+91</span>
                  <input type="tel" value={form.phone} onChange={set('phone')} placeholder="7669911205" className={`flex-1 px-4 py-3.5 rounded-xl border text-sm font-medium focus:outline-none transition-all shadow-sm ${errors.phone ? 'border-rose-300 bg-rose-50 focus:ring-2 focus:ring-rose-100' : 'border-slate-200 bg-white focus:border-[#e87a24] focus:ring-2 focus:ring-orange-100'}`} />
                </div>
              </Field>
              <div />
              <Field label="Password *" error={errors.password}>
                <div className="relative">
                  <input type={showPass ? 'text' : 'password'} value={form.password} onChange={set('password')} placeholder="Min. 6 characters" className={inputCls(errors.password) + ' pr-11'} />
                  <EyeBtn show={showPass} toggle={() => setShowPass(v => !v)} />
                </div>
              </Field>
              <Field label="Confirm Password *" error={errors.confirm}>
                <div className="relative">
                  <input type={showConfirm ? 'text' : 'password'} value={form.confirm} onChange={set('confirm')} placeholder="Repeat password" className={inputCls(errors.confirm) + ' pr-11'} />
                  <EyeBtn show={showConfirm} toggle={() => setShowConfirm(v => !v)} />
                </div>
              </Field>
            </div>

            <button type="submit" disabled={submitting}
              className="w-full mt-5 py-3.5 rounded-xl bg-[#e87a24] hover:bg-[#c45e0e] disabled:bg-slate-300 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-200 transition-all">
              {submitting
                ? <><svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Creating account...</>
                : <>Create Account <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></>}
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-slate-500">
            Already have an account? <button onClick={() => setMode('login')} className="font-bold text-[#e87a24] hover:underline">Sign in</button>
          </p>

          <div className="mt-4 flex items-center justify-center gap-5 pt-3 border-t border-slate-100">
            {['SSL Secured', '10K+ Users', 'Free to start'].map(b => (
              <span key={b} className="text-[10px] text-slate-400 font-semibold">{b}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── User Avatar / Profile Dropdown ─────────────────────────────────────────
export function UserMenu() {
  const { user, logout, setAuthModal } = useAuth();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setOpen(false);
    if (open) document.addEventListener('click', h);
    return () => document.removeEventListener('click', h);
  }, [open]);

  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <button onClick={() => setAuthModal('login')}
          className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors">
          Sign In
        </button>
        <button onClick={() => setAuthModal('signup')}
          className="px-4 py-2 text-sm font-bold bg-[#e87a24] hover:bg-[#c45e0e] text-white rounded-full transition-all shadow-md shadow-orange-200">
          Get Started
        </button>
      </div>
    );
  }

  return (
    <div className="relative" onClick={e => e.stopPropagation()}>
      <button onClick={() => setOpen(v => !v)}
        className="flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-slate-200 hover:border-[#e87a24] hover:bg-orange-50 transition-all">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#e87a24] to-[#c45e0e] flex items-center justify-center text-white font-black text-sm">
          {user.avatar}
        </div>
        <span className="text-sm font-semibold text-slate-700 max-w-[100px] truncate hidden sm:block">{user.name}</span>
        <svg className={`w-3.5 h-3.5 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"/>
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl border border-slate-100 shadow-2xl z-50 overflow-hidden"
          style={{ animation: 'authSlideUp .18s ease forwards' }}>
          <div className="px-4 py-4 bg-gradient-to-br from-slate-50 to-orange-50 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#e87a24] to-[#c45e0e] flex items-center justify-center text-white font-black text-lg flex-shrink-0">{user.avatar}</div>
              <div className="min-w-0">
                <p className="font-black text-slate-900 text-sm truncate">{user.name}</p>
                <p className="text-xs text-slate-500 truncate">{user.email}</p>
              </div>
            </div>
          </div>
          <div className="py-1.5">
            {[['My Profile','👤'],['My Services','📋'],['Documents','📄'],['Notifications','🔔'],['Settings','⚙️']].map(([label, icon]) => (
              <button key={label} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors text-left">
                <span>{icon}</span><span className="font-medium">{label}</span>
              </button>
            ))}
          </div>
          <div className="px-4 py-2 bg-slate-50 border-t border-slate-100">
            <p className="text-[10px] text-slate-400 font-medium">Member since {new Date(user.loggedInAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</p>
          </div>
          <div className="py-1.5 border-t border-slate-100">
            <button onClick={() => { logout(); setOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
              <span className="font-bold">Sign Out</span>
            </button>
          </div>
        </div>
      )}
      <style>{`@keyframes authSlideUp { from { opacity:0; transform:translateY(8px) } to { opacity:1; transform:translateY(0) } }`}</style>
    </div>
  );
}

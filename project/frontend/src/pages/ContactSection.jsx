import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'info@apexbuilders.com' },
  { icon: Phone, label: 'Phone', value: '+1 (415) 555-0112' },
  { icon: MapPin, label: 'Location', value: 'San Diego, CA' },
];

const SOCIALS = [
  { href: '#', label: 'LinkedIn', icon: LinkedInIcon },
  { href: '#', label: 'Facebook', icon: FacebookIcon },
  { href: '#', label: 'Instagram', icon: InstagramIcon },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setForm({ name: '', email: '', subject: '', message: '' });
      }, 2400);
    }, 1200);
  };

  return (
    <section id="contact" className="relative space-y-10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
        <div className="contact-orb absolute top-0 right-0 w-96 h-96 rounded-full bg-rose-600/15 blur-3xl" />
        <div className="contact-orb-2 absolute bottom-0 left-0 w-96 h-96 rounded-full bg-orange-500/15 blur-3xl" />
      </div>

      <div className="glass-panel rounded-3xl p-8 md:p-14 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-black uppercase tracking-widest text-orange-500">
                Get In Touch
              </span>
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Build With a Trusted Contractor
              </h2>
              <p className="text-neutral-400 font-medium leading-relaxed max-w-md">
                Ready to plan your next commercial or residential project? Our team will help you move from concept to completion with confidence.
              </p>
            </div>

            <div className="space-y-3">
              {CONTACT_INFO.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="hover-target flex items-center gap-4 p-4 rounded-2xl bg-white/2 border border-white/5 hover:border-orange-500/30 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-linear-to-br from-orange-500 to-rose-600 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-widest text-neutral-500">
                        {item.label}
                      </p>
                      <p className="text-sm font-semibold text-neutral-200">{item.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-3 pt-2">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="hover-target w-10 h-10 rounded-full flex items-center justify-center bg-white/3 border border-white/5 text-neutral-400 hover:text-white hover:border-orange-500/30 hover:bg-orange-500/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-6 md:p-8 rounded-2xl bg-neutral-900/40 border border-white/5 space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field
                  label="Name"
                  value={form.name}
                  onChange={handleChange('name')}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  focused={focusedField === 'name'}
                  placeholder="Jordan Lee"
                />
                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  focused={focusedField === 'email'}
                  placeholder="jordan@company.com"
                />
              </div>

              <Field
                label="Project Type"
                value={form.subject}
                onChange={handleChange('subject')}
                onFocus={() => setFocusedField('subject')}
                onBlur={() => setFocusedField(null)}
                focused={focusedField === 'subject'}
                placeholder="Commercial renovation"
              />

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  Project Details
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Tell us about your build, timeline, and goals..."
                  className={`hover-target w-full resize-none rounded-xl bg-white/3 border px-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none transition-all ${
                    focusedField === 'message'
                      ? 'border-orange-500/50 shadow-lg shadow-orange-500/10'
                      : 'border-white/10'
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="hover-target w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-linear-to-r from-orange-500 to-rose-600 text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {status === 'idle' && (
                  <>
                    <span>Request a Quote</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
                {status === 'submitting' && (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                    <span>Sending...</span>
                  </>
                )}
                {status === 'success' && (
                  <>
                    <span>Request Received</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes contactOrb { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-30px,20px); } }
        @keyframes contactOrb2 { 0%,100% { transform: translate(0,0); } 50% { transform: translate(30px,-20px); } }
        .contact-orb { animation: contactOrb 10s ease-in-out infinite; }
        .contact-orb-2 { animation: contactOrb2 12s ease-in-out infinite; }
      `}</style>
    </section>
  );
}

function Field({ label, value, onChange, onFocus, onBlur, focused, placeholder, type = 'text' }) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder={placeholder}
        className={`hover-target w-full rounded-xl bg-white/3 border px-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none transition-all ${
          focused ? 'border-orange-500/50 shadow-lg shadow-orange-500/10' : 'border-white/10'
        }`}
      />
    </div>
  );
}

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.94 6.5A1.94 1.94 0 1 1 3.06 6.5a1.94 1.94 0 0 1 3.88 0ZM3.5 8.75h3v11.75h-3V8.75Zm5.25 0h2.87v1.6h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.6v7.09h-3V13.2c0-1.34-.03-3.06-1.86-3.06-1.86 0-2.14 1.45-2.14 2.96v7.4h-3V8.75Z" />
    </svg>
  );
}

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 22v-8.5h2.9l.4-3.2h-3.3V4.2c0-.9.3-1.6 1.6-1.6h1.7V.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.4v2.5H7.2v3.2h2.8V22h3.5Z" />
    </svg>
  );
}

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.2A4.8 4.8 0 1 1 7.2 12 4.8 4.8 0 0 1 12 7.2Zm0 2A2.8 2.8 0 1 0 14.8 12 2.8 2.8 0 0 0 12 9.2Zm4.6-3.2a1.2 1.2 0 1 1-1.2 1.2 1.2 1.2 0 0 1 1.2-1.2Z" />
    </svg>
  );
}

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { contactConfig, profile } from '../data/portfolioData';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [copiedField, setCopiedField] = useState(null);

  const hasApiProvider = Boolean(
    contactConfig.web3FormsKey || contactConfig.formspreeEndpoint
  );

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters long.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const body = encodeURIComponent(
      `Hi Nandani,\n\n${form.message.trim()}\n\n—\n${form.name.trim()}\n${form.email.trim()}`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus({ state: 'sending', message: '' });

    // Option 1: Web3Forms
    if (contactConfig.web3FormsKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: contactConfig.web3FormsKey,
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
            from_name: 'Portfolio Contact Form',
          }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setForm(initialForm);
          setStatus({
            state: 'success',
            message:
              'Thank you! Your message has been sent successfully. Nandani will get back to you soon.',
          });
          return;
        }
        throw new Error(data.message || 'Unable to send message right now.');
      } catch (err) {
        setStatus({
          state: 'error',
          message:
            err.message ||
            'Could not deliver via form service. Please use the email link directly.',
        });
        return;
      }
    }

    // Option 2: Formspree
    if (contactConfig.formspreeEndpoint) {
      try {
        const res = await fetch(contactConfig.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
        if (res.ok) {
          setForm(initialForm);
          setStatus({
            state: 'success',
            message:
              'Thank you! Your message has been delivered successfully.',
          });
          return;
        }
        throw new Error('Unable to send message via Formspree.');
      } catch (err) {
        setStatus({
          state: 'error',
          message:
            err.message ||
            'Could not deliver via form service. Please email directly.',
        });
        return;
      }
    }

    // Option 3: Built-in zero-key direct email delivery via FormSubmit.co
    // (One-time activation click required on the very first submission in Gmail)
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _subject: `[Portfolio] ${form.subject.trim()}`,
          message: form.message.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      });
      const data = await res.json();
      if (res.ok && (data.success === 'true' || data.success === true)) {
        setForm(initialForm);
        setStatus({
          state: 'success',
          message:
            'Thank you! Your message has been sent directly to Nandani. (First-time setup: please click Activate in the confirmation email if prompted.)',
        });
        return;
      }
      throw new Error(data.message || 'FormSubmit delivery unavailable.');
    } catch {
      // Graceful fallback: open pre-filled mailto draft so recruiter is never blocked
      const mailtoUrl = buildMailtoHref();
      window.location.href = mailtoUrl;
      setStatus({
        state: 'fallback',
        message: `Could not reach the mail service right now, so your email client has been opened with a drafted message to ${profile.email}.`,
      });
    }
  };

  const contactItems = [
    {
      key: 'email',
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      copyable: true,
    },
    {
      key: 'phone',
      label: 'Phone',
      value: profile.phone,
      href: profile.phoneHref,
      icon: Phone,
      copyable: true,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: profile.linkedinLabel,
      href: profile.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      key: 'github',
      label: 'GitHub',
      value: profile.githubLabel,
      href: profile.github,
      icon: Github,
      external: true,
    },
    {
      key: 'location',
      label: 'Location',
      value: profile.location,
      href: null,
      icon: MapPin,
    },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-12 max-w-2xl"
        >
          <p className="section-eyebrow mb-3 text-electric-400">// Contact</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
            Let&apos;s Connect &amp; Create{' '}
            <span className="text-gradient">Something Meaningful.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Open to Data Analyst and Business Intelligence opportunities,
            collaborations, and conversations around analytics and dashboards.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Direct contact info cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-3.5 lg:col-span-5"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.key}
                  className="glass-panel glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-4 sm:p-5"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-electric-400/20 bg-gradient-to-br from-electric-500/15 to-violetglow-500/15 text-electric-300">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          className="block truncate text-sm font-medium text-slate-100 transition hover:text-electric-300"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="truncate text-sm font-medium text-slate-100">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>

                  {item.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.value, item.key)}
                      aria-label={`Copy ${item.label}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700/60 bg-navy-950/70 text-slate-400 transition hover:border-electric-400/50 hover:text-white"
                    >
                      {copiedField === item.key ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    className={`w-full rounded-xl border bg-navy-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 focus:ring-electric-400/50 ${
                      errors.name
                        ? 'border-rose-400/70'
                        : 'border-slate-700/60 hover:border-slate-600'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-300">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-xl border bg-navy-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 focus:ring-electric-400/50 ${
                      errors.email
                        ? 'border-rose-400/70'
                        : 'border-slate-700/60 hover:border-slate-600'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-300">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Data Analyst Opportunity / Collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  className={`w-full rounded-xl border bg-navy-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 focus:ring-electric-400/50 ${
                    errors.subject
                      ? 'border-rose-400/70'
                      : 'border-slate-700/60 hover:border-slate-600'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-300">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project, or question..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full resize-none rounded-xl border bg-navy-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none focus:ring-2 focus:ring-electric-400/50 ${
                    errors.message
                      ? 'border-rose-400/70'
                      : 'border-slate-700/60 hover:border-slate-600'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-300">{errors.message}</p>
                )}
              </div>

              {/* Status feedback */}
              {status.state !== 'idle' && status.state !== 'sending' && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                    status.state === 'success'
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                      : status.state === 'fallback'
                      ? 'border-electric-400/35 bg-electric-500/10 text-electric-200'
                      : 'border-rose-400/35 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {status.state === 'success' || status.state === 'fallback' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={status.state === 'sending'}
                  className="btn-primary inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status.state === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-[11px] text-slate-400">
                  {hasApiProvider
                    ? 'Messages are delivered directly to Nandani.'
                    : 'Direct delivery enabled (FormSubmit) with automatic email fallback.'}
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

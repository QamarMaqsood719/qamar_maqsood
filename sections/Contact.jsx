"use client";
import { useState } from "react";
import { personalInfo } from "@/lib/data";
import AnimatedSection from "@/components/AnimatedSection";
import toast from "react-hot-toast";

const contactDetails = [
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}`,
  },
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>,
    label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}`,
  },
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
    label: "Location", value: personalInfo.location, href: null,
  },
];

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { toast.error("Please fill all required fields."); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (data.success) { toast.success("Message sent! I'll reply within 24 hours. ✅"); setForm(initialForm); }
      else toast.error(data.message || "Failed to send. Please try again.");
    } catch { toast.error("Network error. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <section id="contact" className="section-padding px-6 bg-light-bg2 dark:bg-dark-bg2">
      <div className="max-w-6xl mx-auto p-3">
        <AnimatedSection animation="fade-up" className="text-center mb-16">
          <span className="section-label">GET IN TOUCH</span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl mt-2 text-light-heading dark:text-dark-heading">
            Contact <span className="gradient-text">Me</span>
          </h2>
          <p className="text-light-body dark:text-dark-body mt-4 max-w-xl mx-auto">
            Have an opportunity or want to say hello? My inbox is always open connecting, collaborating, and discussing projects!
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info */}
          <AnimatedSection animation="fade-right" delay={200} className="lg:col-span-2 space-y-6">
            {contactDetails.map((item) => (
              <div key={item.label} className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/8 dark:bg-primary/10 border border-primary/15 flex items-center justify-center text-primary dark:text-primary-dark flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <div className="text-light-muted dark:text-dark-muted text-xs font-mono mb-0.5">{item.label}</div>
                  {item.href
                    ? <a href={item.href} className="text-light-heading dark:text-dark-heading font-medium hover:text-primary dark:hover:text-primary-dark transition-colors animated-underline">{item.value}</a>
                    : <span className="text-light-heading dark:text-dark-heading font-medium">{item.value}</span>}
                </div>
              </div>
            ))}
            <div className="pt-6 border-t border-light-border dark:border-dark-border">
              <p className="text-light-muted dark:text-dark-muted text-xs font mb-4">CONNECT WITH ME</p>
              <div className="flex gap-3">
                {[{ href: personalInfo.github, label: "GitHub" }, { href: personalInfo.linkedin, label: "LinkedIn" }, { href: personalInfo.twitter, label: "Twitter" }].map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:text-primary dark:hover:text-primary-dark hover:border-primary/30 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Form */}
          <AnimatedSection animation="fade-left" delay={300} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-light-card dark:bg-dark-card rounded-2xl border border-light-border dark:border-dark-border p-8 space-y-5 shadow-card-light dark:shadow-none">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-light-muted dark:text-dark-muted text-xs font-mono mb-2">Your Name *</label>
                  <input type="text" name="name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    placeholder="Muhammad Ali" required className="input-field w-full rounded-xl px-4 py-3 text-sm focus:outline-none" />
                </div>
                <div>
                  <label className="block text-light-muted dark:text-dark-muted text-xs font-mono mb-2">Email Address *</label>
                  <input type="email" name="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    placeholder="you@email.com" required className="input-field w-full rounded-xl px-4 py-3 text-sm focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-light-muted dark:text-dark-muted text-xs font-mono mb-2">Subject</label>
                <input type="text" name="subject" value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))}
                  placeholder="Internship Opportunity / Project Discussion" className="input-field w-full rounded-xl px-4 py-3 text-sm focus:outline-none" />
              </div>
              <div>
                <label className="block text-light-muted dark:text-dark-muted text-xs font-mono mb-2">Message *</label>
                <textarea name="message" value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                  placeholder="Tell me about the opportunity or project..." required rows={5}
                  className="input-field w-full rounded-xl px-4 py-3 text-sm focus:outline-none resize-none" />
              </div>
              <button type="submit" disabled={loading}
                className="btn-primary !text-white w-full font-display font-bold py-4 rounded-xl text-base disabled:opacity-60 disabled:cursor-not-allowed">
                <span className="flex items-center justify-center gap-2">
                  {loading ? (
                    <><svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Sending...</>
                  ) : (
                    <>Send Message<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg></>
                  )}
                </span>
              </button>
              <p className="text-light-muted dark:text-dark-muted text-xs text-center">
                📧 You'll receive a confirmation email. I typically reply within 24 hours.
              </p>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Mail, Linkedin, Github, Copy, Check, Send, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleMailtoCompose = (e) => {
    e.preventDefault();
    const encodedSubject = encodeURIComponent(subject || 'Connecting from your Portfolio');
    const encodedBody = encodeURIComponent(message);
    window.location.href = `mailto:${personalInfo.email}?subject=${encodedSubject}&body=${encodedBody}`;
  };

  return (
    <section id="contact" className="py-24 border-t border-slate-900 bg-[#080B14]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-2">
            06 // Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Let&apos;s Build &amp; Collaborate
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
            Interested in discussing software engineering roles, open-source mentorship, hackathons,
            or security and AI projects? Reach out directly via email or LinkedIn.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-2xl bg-[#0D111C] border border-slate-800/90">
              <p className="text-xs font-mono text-slate-400 uppercase mb-2">Primary Email</p>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-sm sm:text-base font-medium text-white hover:text-purple-400 transition-colors flex items-center gap-2 truncate"
                >
                  <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                  {personalInfo.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-[#06080F] border border-slate-800 text-slate-300 hover:border-purple-500/40 shrink-0"
                  title="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-5 rounded-2xl bg-[#0D111C] border border-slate-800/90 hover:border-cyan-500/50 transition-colors"
            >
              <p className="text-xs font-mono text-slate-400 uppercase mb-1.5">LinkedIn</p>
              <p className="text-sm sm:text-base font-medium text-white flex items-center gap-2">
                <Linkedin className="w-4 h-4 text-cyan-400" />
                linkedin.com/in/ayantika-jana-0103b6321
              </p>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-5 rounded-2xl bg-[#0D111C] border border-slate-800/90 hover:border-purple-500/50 transition-colors"
            >
              <p className="text-xs font-mono text-slate-400 uppercase mb-1.5">GitHub</p>
              <p className="text-sm sm:text-base font-medium text-white flex items-center gap-2">
                <Github className="w-4 h-4 text-purple-400" />
                github.com/Ayantika2006
              </p>
            </a>

            <div className="p-4 rounded-xl bg-[#06080F] border border-slate-800/80 flex items-center gap-2.5 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-slate-500" />
              Based in {personalInfo.location}
            </div>
          </div>

          <form
            onSubmit={handleMailtoCompose}
            className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-[#0D111C] border border-slate-800/90 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-white">Draft an Email</h3>
              <span className="text-[11px] font-mono text-slate-500">Opens your mail client</span>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-mono text-slate-400 mb-1.5">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship Opportunity / Project Collaboration"
                className="w-full px-4 py-2.5 rounded-lg bg-[#06080F] border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-mono text-slate-400 mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi Ayantika, I came across your portfolio and would love to connect regarding..."
                className="w-full px-4 py-2.5 rounded-lg bg-[#06080F] border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-purple-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium transition-colors"
            >
              <Send className="w-4 h-4" />
              Compose in Email App
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

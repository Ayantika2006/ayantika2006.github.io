import React from 'react';
import { ArrowRight, Github, Linkedin, ShieldCheck, Cpu, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 cyber-grid overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[640px] h-[340px] rounded-full bg-purple-600/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-10 w-[320px] h-[320px] rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-mono text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            B.Tech CSE (Cyber Security) · Open to Collaborations &amp; Opportunities
          </div>

          <div className="space-y-3">
            <p className="text-sm font-mono uppercase tracking-[0.2em] text-purple-400">
              {personalInfo.name}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Building{' '}
              <span className="bg-gradient-to-r from-purple-400 via-violet-300 to-cyan-400 bg-clip-text text-transparent">
                Secure, Intelligent
              </span>{' '}
              &amp; Meaningful Technology.
            </h1>
          </div>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {personalInfo.heroSubtext}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-medium text-sm transition-all shadow-lg shadow-purple-600/25"
            >
              Explore My Work
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0D111C] hover:bg-slate-800/80 border border-slate-700/80 text-slate-200 font-medium text-sm transition-colors"
            >
              Let&apos;s Connect
            </a>

            <div className="flex items-center gap-2.5 pl-1">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-3 rounded-lg bg-[#0D111C] border border-slate-800 text-slate-300 hover:text-white hover:border-purple-500/50 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-3 rounded-lg bg-[#0D111C] border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/50 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl bg-[#0D111C]/90 border border-slate-800/90 p-6 shadow-2xl backdrop-blur-sm">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800/80">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                <span className="w-2.5 h-2.5 rounded-full bg-purple-500/70" />
              </div>
              <span className="font-mono text-xs text-slate-500">developer_profile.json</span>
            </div>

            <div className="font-mono text-xs sm:text-sm space-y-2.5 text-slate-300">
              <p>
                <span className="text-purple-400">const</span>{' '}
                <span className="text-cyan-300">engineer</span> = {'{'}
              </p>
              <p className="pl-4">
                <span className="text-slate-400">name:</span>{' '}
                <span className="text-emerald-300">&quot;Ayantika Jana&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-slate-400">track:</span>{' '}
                <span className="text-emerald-300">&quot;CSE (Cyber Security)&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-slate-400">focus:</span> [
                <span className="text-amber-200">&quot;Backend&quot;</span>,{' '}
                <span className="text-amber-200">&quot;AI&quot;</span>,{' '}
                <span className="text-amber-200">&quot;Security&quot;</span>],
              </p>
              <p className="pl-4">
                <span className="text-slate-400">internshipsCompleted:</span>{' '}
                <span className="text-cyan-400">3</span>,
              </p>
              <p className="pl-4">
                <span className="text-slate-400">cgpa:</span>{' '}
                <span className="text-cyan-400">8.8</span>
              </p>
              <p>{'};'}</p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mt-6 pt-5 border-t border-slate-800/80">
              <div className="p-3 rounded-xl bg-[#06080F] border border-slate-800/80 text-center">
                <ShieldCheck className="w-4 h-4 text-purple-400 mx-auto mb-1.5" />
                <p className="text-[11px] font-medium text-slate-300">Cybersecurity</p>
              </div>
              <div className="p-3 rounded-xl bg-[#06080F] border border-slate-800/80 text-center">
                <Cpu className="w-4 h-4 text-cyan-400 mx-auto mb-1.5" />
                <p className="text-[11px] font-medium text-slate-300">Applied AI</p>
              </div>
              <div className="p-3 rounded-xl bg-[#06080F] border border-slate-800/80 text-center">
                <Code2 className="w-4 h-4 text-purple-400 mx-auto mb-1.5" />
                <p className="text-[11px] font-medium text-slate-300">Backend Dev</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

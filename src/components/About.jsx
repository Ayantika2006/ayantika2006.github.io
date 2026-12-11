import React from 'react';
import { Compass, Layers, GitBranch } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-400 mb-2">
            01 // About Me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Curiosity-Driven Engineering with a Security Mindset
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5 text-slate-300 leading-relaxed text-base">
            <p>
              I am a third-year undergraduate pursuing a{' '}
              <span className="text-white font-medium">
                B.Tech in Computer Science and Engineering with a specialization in Cyber Security
              </span>{' '}
              at Siksha &apos;O&apos; Anusandhan University (ITER), Bhubaneswar, currently holding a{' '}
              <span className="text-cyan-400 font-medium">8.8 / 10 CGPA</span>.
            </p>
            <p>
              My technical work sits at the intersection of{' '}
              <span className="text-white font-medium">
                backend software engineering, applied artificial intelligence, and cybersecurity
              </span>
              . Across three completed internships—spanning Python backend engineering, React.js
              frontend development, and AI for sustainability—I have focused on writing clean,
              testable code and understanding how real-world systems behave under constraints.
            </p>
            <p>
              Whether building cache-first web scrapers, multimodal phishing detection pipelines, or
              cryptographic utilities, I enjoy experimenting, collaborating on open-source software,
              and learning how systems can be made more reliable and secure.
            </p>

            <blockquote className="p-4 rounded-xl bg-[#0D111C] border-l-2 border-purple-500 text-sm text-slate-300 italic">
              &ldquo;{personalInfo.brandPhilosophy}&rdquo;
            </blockquote>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-xl bg-[#0D111C] border border-slate-800/90 flex gap-4">
              <div className="p-2.5 h-fit rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">Academic Foundation</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Third-year B.Tech CSE (Cyber Security) student at ITER, SOA University with an 8.8/10 CGPA.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#0D111C] border border-slate-800/90 flex gap-4">
              <div className="p-2.5 h-fit rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">Practical Internship Experience</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Completed three internships covering FastAPI/Flask backends, React.js interfaces, and AI sustainability workflows.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#0D111C] border border-slate-800/90 flex gap-4">
              <div className="p-2.5 h-fit rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                <GitBranch className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">Open-Source &amp; Building</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Passionate about open-source collaboration, developer tooling, cryptography, and intelligent web systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { internships } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 border-t border-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-400 mb-2">
            03 // Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Internship Timeline
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l border-slate-800 space-y-10">
          {internships.map((item, idx) => (
            <div key={item.organization} className="relative group">
              <span
                className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-[#06080F] ${
                  idx % 2 === 0 ? 'bg-purple-500' : 'bg-cyan-400'
                }`}
              />

              <div className="p-6 sm:p-7 rounded-2xl bg-[#0D111C] border border-slate-800/90 hover:border-purple-500/40 transition-all">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">{item.role}</h3>
                    <p className="text-sm font-medium text-purple-400 flex items-center gap-2 mt-1">
                      <Briefcase className="w-3.5 h-3.5" />
                      {item.organization}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#06080F] border border-slate-800 text-slate-400">
                    {item.period}
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mb-4">{item.summary}</p>

                <ul className="space-y-2 mb-5">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-400">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-purple-500/10 text-purple-300 border border-purple-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

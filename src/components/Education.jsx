import React from 'react';
import { GraduationCap, Award, MapPin } from 'lucide-react';
import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-24 border-t border-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-400 mb-2">
            05 // Education
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Academic Background
          </h2>
        </div>

        <div className="p-7 sm:p-8 rounded-2xl bg-[#0D111C] border border-slate-800/90 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400">
              <GraduationCap className="w-4 h-4" />
              {education.status} · {education.period}
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {education.degree}
            </h3>
            <p className="text-sm font-medium text-purple-400">
              Specialization: {education.specialization}
            </p>
            <p className="text-sm text-slate-300">
              {education.institution} — {education.instituteShort}
            </p>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 pt-1">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              Bhubaneswar, Odisha, India
            </p>
          </div>

          <div className="shrink-0 p-5 rounded-xl bg-[#06080F] border border-slate-800 text-center min-w-[160px]">
            <Award className="w-5 h-5 text-purple-400 mx-auto mb-1.5" />
            <p className="text-xs font-mono uppercase text-slate-400">Current CGPA</p>
            <p className="text-2xl font-extrabold text-white mt-0.5">{education.cgpa}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

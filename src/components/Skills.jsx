import React from 'react';
import { Code, Layout, Server, Wrench, Shield } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  Programming: Code,
  Frontend: Layout,
  Backend: Server,
  'Tools & Platforms': Wrench,
  'Security & AI Domains': Shield,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-slate-900 bg-[#080B14]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-2">
            02 // Technical Skills
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Core Technologies &amp; Domains
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const IconComponent = iconMap[category.title] || Code;
            const isPurple = category.accent === 'purple';

            return (
              <div
                key={category.title}
                className="p-6 rounded-2xl bg-[#0D111C] border border-slate-800/90 hover:border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className={`p-2 rounded-lg border ${
                      isPurple
                        ? 'bg-purple-500/10 border-purple-500/25 text-purple-400'
                        : 'bg-cyan-500/10 border-cyan-500/25 text-cyan-400'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                  </span>
                  <h3 className="font-semibold text-white text-base">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#06080F] text-slate-300 border border-slate-800 hover:border-purple-500/40 hover:text-white transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

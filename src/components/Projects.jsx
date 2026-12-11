import React from 'react';
import { Github, FolderGit2, Sparkles } from 'lucide-react';
import { projects, personalInfo } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-slate-900 bg-[#080B14]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400 mb-2">
              04 // Featured Projects
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Selected Engineering &amp; Security Builds
            </h2>
          </div>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-mono text-purple-400 hover:text-purple-300 transition-colors"
          >
            <Github className="w-4 h-4" />
            View Full GitHub Profile
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-[#0D111C] border border-slate-800/90 hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400">
                    <FolderGit2 className="w-3.5 h-3.5" />
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-purple-500/10 text-purple-300 border border-purple-500/25">
                      <Sparkles className="w-3 h-3" />
                      Featured
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white mb-2.5">{project.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  {project.description}
                </p>

                <ul className="space-y-1.5 mb-6">
                  {project.features.map((feat) => (
                    <li key={feat} className="text-xs text-slate-400 flex items-start gap-2">
                      <span className="text-purple-400 mt-0.5">▹</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#06080F] text-slate-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-purple-400 transition-colors shrink-0"
                >
                  <Github className="w-4 h-4" />
                  Source Code
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

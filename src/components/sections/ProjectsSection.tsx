import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, X, Layers } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/portfolio';

const ProjectPreviewArt: React.FC<{ motif: ProjectItem['motif'] }> = ({ motif }) => {
  switch (motif) {
    case 'lost-found':
      return (
        <svg viewBox="0 0 640 380" fill="none" className="h-full w-full">
          <rect width="640" height="380" fill="#080A12" />
          <path d="M0 95 H640 M0 190 H640 M0 285 H640" stroke="#F1F0E9" strokeOpacity="0.06" />
          <path d="M160 0 V380 M320 0 V380 M480 0 V380" stroke="#F1F0E9" strokeOpacity="0.06" />
          {/* Browser / App Window Frame */}
          <rect x="48" y="42" width="544" height="296" fill="#0D1020" stroke="#F1F0E9" strokeOpacity="0.18" />
          <line x1="48" y1="78" x2="592" y2="78" stroke="#F1F0E9" strokeOpacity="0.12" />
          <circle cx="70" cy="60" r="4" fill="#F4E342" />
          <circle cx="86" cy="60" r="4" fill="#F1F0E9" fillOpacity="0.25" />
          <circle cx="102" cy="60" r="4" fill="#F1F0E9" fillOpacity="0.25" />
          <text x="132" y="64" fill="#A2A5B3" fontFamily="JetBrains Mono, monospace" fontSize="11">
            campus-lost-and-found / express-api
          </text>
          {/* Search + Report Feed Wireframe */}
          <rect x="74" y="102" width="210" height="210" fill="#101633" stroke="#263DA8" strokeOpacity="0.6" />
          <circle cx="179" cy="186" r="54" stroke="#3557E8" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="179" cy="186" r="28" stroke="#F4E342" strokeWidth="1.5" />
          <circle cx="179" cy="186" r="5" fill="#F4E342" />
          <text x="92" y="284" fill="#F1F0E9" fontFamily="JetBrains Mono, monospace" fontSize="11">
            LOCATE · REPORT · CLAIM
          </text>

          <rect x="308" y="102" width="258" height="62" fill="#080A12" stroke="#F1F0E9" strokeOpacity="0.15" />
          <rect x="324" y="118" width="76" height="8" fill="#F4E342" />
          <rect x="324" y="136" width="180" height="6" fill="#F1F0E9" fillOpacity="0.35" />

          <rect x="308" y="176" width="258" height="62" fill="#080A12" stroke="#F1F0E9" strokeOpacity="0.15" />
          <rect x="324" y="192" width="96" height="8" fill="#3557E8" />
          <rect x="324" y="210" width="152" height="6" fill="#F1F0E9" fillOpacity="0.35" />

          <rect x="308" y="250" width="258" height="62" fill="#080A12" stroke="#F1F0E9" strokeOpacity="0.15" />
          <rect x="324" y="266" width="64" height="8" fill="#F1F0E9" fillOpacity="0.7" />
          <rect x="324" y="284" width="194" height="6" fill="#F1F0E9" fillOpacity="0.3" />
        </svg>
      );

    case 'cattle-ai':
      return (
        <svg viewBox="0 0 640 380" fill="none" className="h-full w-full">
          <rect width="640" height="380" fill="#080A12" />
          <rect x="48" y="42" width="544" height="296" fill="#0D1020" stroke="#F1F0E9" strokeOpacity="0.18" />
          {/* Vision Sample Frame */}
          <rect x="74" y="70" width="246" height="240" fill="#101633" stroke="#F4E342" strokeWidth="1.5" />
          {/* Corner Detection Brackets */}
          <path d="M90 104 V86 H108 M286 86 H304 V104 M90 276 V294 H108 M286 294 H304 V276" stroke="#F1F0E9" strokeWidth="2" />
          <path
            d="M150 228 C150 184, 178 162, 197 162 C216 162, 244 184, 244 228 L226 258 H168 Z"
            fill="#263DA8"
            fillOpacity="0.55"
            stroke="#F1F0E9"
            strokeWidth="1.75"
          />
          <path d="M166 168 C142 152, 134 134, 146 126 M228 168 C252 152, 260 134, 248 126" stroke="#F4E342" strokeWidth="3" strokeLinecap="round" />
          <text x="90" y="280" fill="#F4E342" fontFamily="JetBrains Mono, monospace" fontSize="11">
            PILLOW → NUMPY → TF
          </text>

          {/* Inference Tensor Pipeline */}
          <text x="352" y="92" fill="#A2A5B3" fontFamily="JetBrains Mono, monospace" fontSize="11">
            FLASK INFERENCE PIPELINE
          </text>
          <circle cx="388" cy="144" r="10" stroke="#F4E342" strokeWidth="2" />
          <circle cx="388" cy="198" r="10" stroke="#F1F0E9" strokeOpacity="0.6" strokeWidth="2" />
          <circle cx="388" cy="252" r="10" stroke="#F4E342" strokeWidth="2" />

          <circle cx="472" cy="171" r="10" stroke="#3557E8" strokeWidth="2" />
          <circle cx="472" cy="225" r="10" stroke="#3557E8" strokeWidth="2" />

          <circle cx="546" cy="198" r="13" fill="#F4E342" />
          <path
            d="M398 144 L462 171 M398 198 L462 171 M398 198 L462 225 M398 252 L462 225 M482 171 L533 198 M482 225 L533 198"
            stroke="#F1F0E9"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <rect x="352" y="282" width="212" height="28" fill="#080A12" stroke="#F1F0E9" strokeOpacity="0.16" />
          <text x="366" y="300" fill="#F1F0E9" fontFamily="JetBrains Mono, monospace" fontSize="11">
            PREDICTION: BREED CLASS
          </text>
        </svg>
      );

    case 'coord-ml':
      return (
        <svg viewBox="0 0 640 380" fill="none" className="h-full w-full">
          <rect width="640" height="380" fill="#080A12" />
          <rect x="48" y="42" width="544" height="296" fill="#0D1020" stroke="#F1F0E9" strokeOpacity="0.18" />
          {/* Coordinate Graticule */}
          <circle cx="204" cy="190" r="96" stroke="#F1F0E9" strokeOpacity="0.22" strokeWidth="1.5" />
          <ellipse cx="204" cy="190" rx="46" ry="96" stroke="#3557E8" strokeWidth="1.5" />
          <ellipse cx="204" cy="190" rx="96" ry="34" stroke="#F4E342" strokeWidth="1.5" strokeDasharray="5 5" />
          <line x1="108" y1="190" x2="300" y2="190" stroke="#F1F0E9" strokeOpacity="0.18" />
          <circle cx="232" cy="168" r="7" fill="#F4E342" />
          <circle cx="232" cy="168" r="16" stroke="#F4E342" strokeOpacity="0.4" />

          {/* Regression Plane */}
          <rect x="344" y="76" width="218" height="228" fill="#101633" stroke="#F1F0E9" strokeOpacity="0.15" />
          <path d="M368 264 L538 112" stroke="#F4E342" strokeWidth="2.5" />
          <circle cx="384" cy="242" r="4" fill="#F1F0E9" />
          <circle cx="416" cy="218" r="4" fill="#F1F0E9" />
          <circle cx="452" cy="184" r="4" fill="#F1F0E9" />
          <circle cx="496" cy="154" r="4" fill="#F1F0E9" />
          <text x="366" y="102" fill="#A2A5B3" fontFamily="JetBrains Mono, monospace" fontSize="11">
            LAT / LON REGRESSION
          </text>
        </svg>
      );

    case 'terminal-calc':
      return (
        <svg viewBox="0 0 640 380" fill="none" className="h-full w-full">
          <rect width="640" height="380" fill="#080A12" />
          <rect x="58" y="48" width="524" height="284" fill="#05060B" stroke="#F1F0E9" strokeOpacity="0.25" />
          <line x1="58" y1="88" x2="582" y2="88" stroke="#F1F0E9" strokeOpacity="0.12" />
          <text x="84" y="73" fill="#A2A5B3" fontFamily="JetBrains Mono, monospace" fontSize="12">
            bash — terminal_calculator.c
          </text>
          <text x="88" y="138" fill="#F4E342" fontFamily="JetBrains Mono, monospace" fontSize="16">
            $ gcc main.c -o calc &amp;&amp; ./calc
          </text>
          <text x="88" y="178" fill="#F1F0E9" fontFamily="JetBrains Mono, monospace" fontSize="15">
            &gt; enter expression: 1024 / 16
          </text>
          <text x="88" y="214" fill="#F1F0E9" fontFamily="JetBrains Mono, monospace" fontSize="15">
            = 64.00
          </text>
          <text x="88" y="264" fill="#A2A5B3" fontFamily="JetBrains Mono, monospace" fontSize="13">
            [process exited with status 0]
          </text>
          <rect x="88" y="284" width="10" height="16" fill="#F4E342" />
        </svg>
      );
  }
};

export const ProjectsSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featuredProjects = PROJECTS.slice(0, 2);
  const secondaryProjects = PROJECTS.slice(2);

  return (
    <section
      id="projects"
      className="relative border-y border-[#F1F0E9]/10 bg-[#0D1020] px-5 py-24 sm:px-8 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Editorial Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-[#F1F0E9]/12 pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#F4E342]">
              03 / SELECTED CASE STUDIES
            </span>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight text-[#F1F0E9] sm:text-6xl">
              THINGS I&apos;VE{' '}
              <span className="font-serif font-normal italic text-[#F4E342]">built.</span>
            </h2>
          </div>

          <p className="max-w-md font-body text-sm leading-relaxed text-[#A2A5B3]">
            Full-stack prototypes, deep learning web applications, and core systems exercises.
            Source links route directly to my GitHub repositories page.
          </p>
        </div>

        {/* Featured Alternating Case Studies (01 & 02) */}
        <div className="space-y-20">
          {featuredProjects.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Large Interactive Preview */}
                <div
                  className={`group relative overflow-hidden border border-[#F1F0E9]/15 bg-[#080A12] transition-colors hover:border-[#F4E342]/70 lg:col-span-7 ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title} case study`}
                    className="block w-full text-left"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]">
                        <ProjectPreviewArt motif={project.motif} />
                      </div>
                    </div>
                  </button>
                </div>

                {/* Editorial Case Brief */}
                <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3 font-mono text-xs text-[#A2A5B3]">
                    <span className="text-[#F4E342]">{project.number}</span>
                    <span>/</span>
                    <span>{project.accentLabel}</span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl leading-tight tracking-tight text-[#F1F0E9] sm:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-2 font-serif text-xl italic text-[#F4E342]">
                    {project.subtitle}
                  </p>

                  <p className="mt-5 font-body text-base leading-relaxed text-[#A2A5B3]">
                    {project.description}
                  </p>

                  <p className="mt-4 border-t border-[#F1F0E9]/10 pt-4 font-mono text-xs text-[#F1F0E9]/80">
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="border-b border-[#F4E342] pb-0.5 font-mono text-xs tracking-widest text-[#F4E342] uppercase transition-colors hover:text-[#F1F0E9]"
                    >
                      Inspect Case Study
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs tracking-widest text-[#F1F0E9]/80 uppercase transition-colors hover:text-[#F4E342]"
                    >
                      <span>View on GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Asymmetrical Secondary Spread (03 & 04) */}
        <div className="mt-24 grid grid-cols-1 gap-12 border-t border-[#F1F0E9]/12 pt-16 lg:grid-cols-12">
          {secondaryProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`group flex flex-col justify-between ${
                idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
              }`}
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} details`}
                  className="block w-full overflow-hidden border border-[#F1F0E9]/15 bg-[#080A12] transition-colors group-hover:border-[#F4E342]/70"
                >
                  <div className={idx === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}>
                    <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]">
                      <ProjectPreviewArt motif={project.motif} />
                    </div>
                  </div>
                </button>

                <div className="mt-6 flex items-center gap-3 font-mono text-xs text-[#A2A5B3]">
                  <span className="text-[#F4E342]">{project.number}</span>
                  <span>/</span>
                  <span>{project.accentLabel}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl tracking-tight text-[#F1F0E9] sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-3 font-body text-sm leading-relaxed text-[#A2A5B3] sm:text-base">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#F1F0E9]/10 pt-4">
                <p className="font-mono text-xs text-[#F1F0E9]/75">
                  {project.technologies.join(' · ')}
                </p>

                <div className="mt-4 flex items-center gap-6">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="border-b border-[#F4E342] pb-0.5 font-mono text-xs tracking-widest text-[#F4E342] uppercase transition-colors hover:text-[#F1F0E9]"
                  >
                    Case Study
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs tracking-widest text-[#F1F0E9]/80 uppercase transition-colors hover:text-[#F4E342]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Editorial Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#080A12]/88 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              initial={prefersReduced ? undefined : { y: 16, opacity: 0 }}
              animate={prefersReduced ? undefined : { y: 0, opacity: 1 }}
              exit={prefersReduced ? undefined : { y: 16, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl border border-[#F1F0E9]/25 bg-[#0D1020] p-6 text-[#F1F0E9] sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center border border-[#F1F0E9]/20 text-[#F1F0E9] transition-colors hover:border-[#F4E342] hover:text-[#F4E342]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs tracking-[0.2em] text-[#F4E342]">
                PROJECT {selectedProject.number} // {selectedProject.accentLabel}
              </span>

              <h3
                id="modal-project-title"
                className="mt-3 font-display text-2xl text-[#F1F0E9] sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <div className="mt-5 border border-[#F1F0E9]/15 bg-[#080A12]">
                <div className="aspect-[16/9]">
                  <ProjectPreviewArt motif={selectedProject.motif} />
                </div>
              </div>

              <p className="mt-5 font-body text-sm leading-relaxed text-[#F1F0E9]/90 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-4 border-l-2 border-[#F4E342] pl-4">
                <div className="mb-1 flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#F4E342]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>IMPLEMENTATION NOTE</span>
                </div>
                <p className="font-body text-sm text-[#A2A5B3]">
                  {selectedProject.architectureNote}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F1F0E9]/12 pt-5">
                <span className="font-mono text-xs text-[#A2A5B3]">
                  {selectedProject.technologies.join(' · ')}
                </span>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#F4E342] px-4 py-2 font-mono text-xs font-semibold tracking-wider text-[#080A12] uppercase transition-colors hover:bg-[#F1F0E9]"
                >
                  <span>Open GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

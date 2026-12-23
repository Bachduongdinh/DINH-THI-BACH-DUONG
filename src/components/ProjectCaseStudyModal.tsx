import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Play, X } from 'lucide-react';
import { Language } from '../data/portfolioData';
import {
  ProjectCaseStudy,
  projectCategories,
  projects,
} from '../data/projects';
import { getTranslation } from '../data/translations';

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy | null;
  lang: Language;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onVideoPlaybackChange: (playing: boolean) => void;
}

export function ProjectCaseStudyModal({
  project,
  lang,
  onClose,
  onSelectProject,
  onVideoPlaybackChange,
}: ProjectCaseStudyModalProps) {
  const t = getTranslation(lang);
  const [embedActive, setEmbedActive] = useState(false);

  useEffect(() => {
    setEmbedActive(false);
    return () => {
      onVideoPlaybackChange(false);
    };
  }, [project?.id, onVideoPlaybackChange]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const currentIdx = project
    ? projects.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIdx >= 0
      ? projects[(currentIdx - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? projects[(currentIdx + 1) % projects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#121010]/85 backdrop-blur-sm overflow-y-auto p-0 sm:p-6 lg:p-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-[#FFF5E8] text-[#211919] shadow-2xl my-auto"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#800000]/18 bg-[#FFF5E8]/95 backdrop-blur-md px-6 sm:px-10 py-4">
              <div className="flex items-center gap-3 text-xs text-[#5A3737] min-w-0">
                <span className="font-serif italic text-base font-medium text-[#800000]">
                  {project.number}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate font-medium">{project.organization}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t.projects.closeCaseStudy}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#800000]/25 text-[#800000] hover:bg-[#800000] hover:text-[#FFF5E8] transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="px-6 sm:px-10 py-10 space-y-10">
              <div>
                <p className="text-xs font-semibold text-[#800000] mb-3">
                  {project.categories
                    .map(
                      (catId) =>
                        projectCategories.find((c) => c.id === catId)?.label[
                          lang
                        ] ?? catId
                    )
                    .join(' · ')}
                </p>
                <h2
                  id="case-study-title"
                  className="font-serif text-3xl sm:text-5xl leading-[1.08] text-[#800000]"
                >
                  {project.title[lang]}
                </h2>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-5 pt-5 border-t border-[#800000]/18 text-sm">
                  <div>
                    <p className="text-xs text-[#5A3737] mb-1">
                      {t.projects.orgLabel}
                    </p>
                    <p className="font-semibold text-[#211919]">
                      {project.organization}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#5A3737] mb-1">
                      {t.projects.roleLabel}
                    </p>
                    <p className="font-semibold text-[#211919]">
                      {project.role[lang]}
                    </p>
                  </div>
                  {project.period && (
                    <div>
                      <p className="text-xs text-[#5A3737] mb-1">
                        {t.projects.periodLabel}
                      </p>
                      <p className="font-semibold tabular-nums text-[#211919]">
                        {project.period[lang]}
                      </p>
                    </div>
                  )}
                </div>

                {project.links.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#800000] hover:bg-[#650000] text-[#FFF5E8] px-5 py-2.5 text-xs font-semibold transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{link.label[lang]}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {project.youtubeEmbedId ? (
                <div className="relative aspect-video w-full overflow-hidden border-4 border-[#F5EBDD] shadow-lg bg-[#121010]">
                  {embedActive ? (
                    <iframe
                      className="h-full w-full"
                      src={`https://www.youtube.com/embed/${project.youtubeEmbedId}?autoplay=1&rel=0`}
                      title={project.title[lang]}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setEmbedActive(true);
                        onVideoPlaybackChange(true);
                      }}
                      className="group relative h-full w-full cursor-pointer text-left"
                    >
                      {project.coverImage && (
                        <img
                          src={project.coverImage}
                          alt={project.coverAlt?.[lang] ?? project.title[lang]}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      )}
                      <div className="absolute inset-0 bg-[#121010]/40 flex flex-col items-center justify-center gap-3 text-[#F5EBDD]">
                        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF5E8] text-[#800000] shadow-md group-hover:scale-105 transition-transform">
                          <Play className="h-6 w-6 ml-0.5" />
                        </span>
                        <span className="font-serif italic text-lg">
                          {t.dance.videoPlayBtn}
                        </span>
                      </div>
                    </button>
                  )}
                </div>
              ) : (
                <div className="theatre-maroon aspect-[16/6] w-full flex items-end justify-between p-8 text-[#F5EBDD]">
                  <span className="font-serif italic text-4xl sm:text-6xl leading-none">
                    {project.editorialTheme.monogram}
                  </span>
                  <span className="text-xs text-[#D9AAA5]">
                    {project.editorialTheme.eyebrow}
                  </span>
                </div>
              )}

              <div className="space-y-8 divide-y divide-[#800000]/16">
                <section>
                  <h3 className="font-serif italic text-xl text-[#800000] mb-2">
                    {t.projects.sections.overview}
                  </h3>
                  <p className="text-[15px] leading-[1.75] text-[#211919]">
                    {project.caseStudy.overview[lang]}
                  </p>
                </section>

                <section className="pt-7">
                  <h3 className="font-serif italic text-xl text-[#800000] mb-2">
                    {t.projects.sections.context}
                  </h3>
                  <p className="text-[15px] leading-[1.75] text-[#211919]">
                    {project.caseStudy.contextObjectives[lang]}
                  </p>
                </section>

                <section className="pt-7">
                  <h3 className="font-serif italic text-xl text-[#800000] mb-3">
                    {t.projects.sections.responsibilities}
                  </h3>
                  <ul className="space-y-2.5 text-[15px] leading-[1.68] text-[#211919]">
                    {project.caseStudy.responsibilities[lang].map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="font-serif italic text-[#800000] shrink-0">
                          0{i + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="pt-7">
                  <h3 className="font-serif italic text-xl text-[#800000] mb-2">
                    {t.projects.sections.approach}
                  </h3>
                  <p className="text-[15px] leading-[1.75] text-[#211919]">
                    {project.caseStudy.approachExecution[lang]}
                  </p>
                </section>

                <section className="pt-7">
                  <h3 className="font-serif italic text-xl text-[#800000] mb-3">
                    {t.projects.sections.results}
                  </h3>
                  <ul className="space-y-2 text-[15px] leading-[1.68] text-[#800000]">
                    {project.caseStudy.resultsImpact[lang].map((res, i) => (
                      <li key={i} className="flex gap-3">
                        <span aria-hidden="true">—</span>
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="pt-7">
                  <h3 className="font-serif italic text-xl text-[#800000] mb-2">
                    {t.projects.sections.takeaways}
                  </h3>
                  <p className="font-serif italic text-xl sm:text-2xl leading-[1.45] text-[#211919]">
                    &ldquo;{project.caseStudy.keyTakeaways[lang]}&rdquo;
                  </p>
                </section>

                {project.gallery.length > 0 && (
                  <section className="pt-7">
                    <h3 className="font-serif italic text-xl text-[#800000] mb-5">
                      {t.projects.sections.gallery}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {project.gallery.map((media) => (
                        <figure key={media.src} className="polaroid-frame-sm">
                          <img
                            src={media.src}
                            alt={media.alt[lang]}
                            loading="lazy"
                            className="w-full aspect-square object-cover"
                          />
                          <figcaption className="font-serif italic text-xs text-[#800000] mt-2.5 text-center">
                            {media.caption[lang]}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              <p className="text-xs text-[#5A3737] pt-4 border-t border-[#800000]/16">
                {t.projects.noConfidential}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#800000]/16">
                {prevProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="group flex items-center gap-3 text-left cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4 text-[#800000] shrink-0" />
                    <div>
                      <p className="text-[11px] text-[#5A3737]">
                        {t.projects.prevProject}
                      </p>
                      <p className="font-serif italic text-lg text-[#211919] group-hover:text-[#800000] transition-colors">
                        {prevProject.title[lang]}
                      </p>
                    </div>
                  </button>
                )}

                {nextProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="group flex items-center justify-end gap-3 text-right cursor-pointer"
                  >
                    <div>
                      <p className="text-[11px] text-[#5A3737]">
                        {t.projects.nextProject}
                      </p>
                      <p className="font-serif italic text-lg text-[#211919] group-hover:text-[#800000] transition-colors">
                        {nextProject.title[lang]}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#800000] shrink-0" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

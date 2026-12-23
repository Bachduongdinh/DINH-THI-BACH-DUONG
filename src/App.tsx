import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { AmbientMusicPlayer } from './components/AmbientMusicPlayer';
import { ChapterNav } from './components/ChapterNav';
import { ContactSection } from './components/ContactSection';
import { ContinuousRibbon } from './components/ContinuousRibbon';
import { DanceInteractionController } from './components/DanceInteractionController';
import { DanceSection } from './components/DanceSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { ImpactSection } from './components/ImpactSection';
import { Navbar } from './components/Navbar';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { ProjectsSection } from './components/ProjectsSection';
import { RibbonCursor } from './components/RibbonCursor';
import { SkillsSection } from './components/SkillsSection';
import { Language } from './data/portfolioData';
import { ProjectCaseStudy } from './data/projects';

const THEME_KEY = 'bd_portfolio_theme_v3';
const LANG_KEY = 'bd_portfolio_lang_v1';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'dark';
  });

  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'vi') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'en';
  });

  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [pausedByVideo, setPausedByVideo] = useState(false);
  const [audioEnergy, setAudioEnergy] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        theme === 'dark' ? '#800000' : '#F5EBDD'
      );
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'en'
        ? 'Bạch Dương — In Motion.'
        : 'Đinh Thị Bạch Dương — Cuộc Sống Chuyển Động.';
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const handleToggleTheme = useCallback(
    () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    []
  );
  const handleToggleMusic = useCallback(
    () => setIsMusicPlaying((prev) => !prev),
    []
  );
  const handleVideoPlaybackChange = useCallback((playing: boolean) => {
    setPausedByVideo(playing);
  }, []);

  // Determine whether fixed right-side dancer, ribbon cursor & chapter nav sit on an ivory surface
  const onIvoryBand =
    theme === 'light'
      ? scrollProgress < 0.28 || (scrollProgress > 0.44 && scrollProgress < 0.72)
      : scrollProgress > 0.11 && scrollProgress < 0.3;

  // Hide floating companion during final Contact where the Encore/Bow stage takes center
  const showAmbientDancer = scrollProgress < 0.91;

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <div className="min-h-screen bg-[var(--bg-hero)] text-[var(--text-hero)] relative">
        <div className="paper-grain no-print" aria-hidden="true" />

        {/* Desktop silk ribbon cursor with dynamic interaction labels */}
        <RibbonCursor isOnIvory={onIvoryBand} disabled={motionPaused} />

        {/* Continuous Scroll-Drawn Silk Ribbon */}
        <ContinuousRibbon onProgress={setScrollProgress} />

        {/* Slim Integrated Navigation Bar */}
        <Navbar
          lang={lang}
          onToggleLang={setLang}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          isMusicPlaying={isMusicPlaying && !pausedByVideo}
          onToggleMusic={handleToggleMusic}
        />

        {/* Right-Side Vertical 00–08 Chapter Progress Navigation */}
        <ChapterNav lang={lang} isOnIvory={onIvoryBand} />

        {/* Subtle decorative motion pause control for accessibility */}
        <button
          type="button"
          onClick={() => setMotionPaused((p) => !p)}
          aria-pressed={motionPaused}
          title={
            motionPaused
              ? lang === 'en'
                ? 'Resume decorative motion'
                : 'Bật lại chuyển động'
              : lang === 'en'
              ? 'Pause decorative motion'
              : 'Tạm dừng chuyển động'
          }
          className="no-print hidden xl:inline-flex fixed bottom-5 right-5 z-30 items-center gap-1.5 rounded-full border border-current/25 px-3 py-1.5 text-[11px] font-medium backdrop-blur-sm transition-colors cursor-pointer opacity-75 hover:opacity-100"
          style={{
            color: onIvoryBand ? '#800000' : '#F5EBDD',
            backgroundColor: onIvoryBand
              ? 'rgba(255, 245, 232, 0.72)'
              : 'rgba(18, 16, 16, 0.52)',
          }}
        >
          {motionPaused ? (
            <Play className="h-2.5 w-2.5" />
          ) : (
            <Pause className="h-2.5 w-2.5" />
          )}
          <span>
            {motionPaused
              ? lang === 'en'
                ? 'Motion paused'
                : 'Đã tạm dừng'
              : lang === 'en'
              ? 'Motion on'
              : 'Chuyển động'}
          </span>
        </button>

        {/* Interactive Articulated Dancer Companion State Machine */}
        <DanceInteractionController
          scrollProgress={Math.min(0.95, scrollProgress)}
          onIvoryBand={onIvoryBand}
          lang={lang}
          isMusicPlaying={isMusicPlaying && !pausedByVideo}
          audioEnergy={audioEnergy}
          motionPaused={motionPaused}
          visible={showAmbientDancer}
        />

        <main className="no-print">
          {/* 00 / The Opening — #800000 Maroon */}
          <HeroSection lang={lang} />

          {/* 01 / Behind the Movement — Warm Ivory */}
          <AboutSection lang={lang} />

          {/* 02 / The Foundation (Academic ONLY) — Warm Ivory */}
          <EducationSection lang={lang} />

          {/* 03 / Taking the Lead (Extracurricular ONLY) — Deep Maroon */}
          <ExperienceSection
            lang={lang}
            onSelectProject={setSelectedProject}
          />

          {/* 04 / Making an Impact — Interactive Data Storytelling */}
          <ImpactSection lang={lang} motionPaused={motionPaused} />

          {/* 05 / From Ideas to Reality — Horizontal Gallery */}
          <ProjectsSection
            lang={lang}
            onSelectProject={setSelectedProject}
          />

          {/* 06 / My Creative Toolkit — Vintage Black */}
          <SkillsSection lang={lang} />

          {/* 07 / When Words End — Maroon + 22-Pose Stage + Draggable Filmstrip */}
          <DanceSection
            lang={lang}
            onVideoPlaybackChange={handleVideoPlaybackChange}
          />
        </main>

        {/* 08 / The Final Bow + Velvet Theatre Curtains + Encore */}
        <div className="no-print">
          <ContactSection lang={lang} audioEnergy={audioEnergy} />
        </div>

        {/* Groovy 105 BPM Vintage Vinyl Music Player */}
        <AmbientMusicPlayer
          lang={lang}
          isPlaying={isMusicPlaying}
          onSetPlaying={setIsMusicPlaying}
          pausedByVideo={pausedByVideo}
          onAudioEnergy={setAudioEnergy}
        />

        {/* Project Case Study Modal */}
        <ProjectCaseStudyModal
          project={selectedProject}
          lang={lang}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
          onVideoPlaybackChange={handleVideoPlaybackChange}
        />
      </div>
    </MotionConfig>
  );
}

import { ArrowDown, Github, Linkedin, ArrowRight } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { contactInfo } from '../data/content';

const highlights = [
  '15+ Years of Experience',
  'Enterprise Software Engineering',
  'Automation & Reliability',
  'Generative AI Engineering Focus',
];

export function Hero() {
  const { ref, isVisible } = useIntersectionObserver();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const scrollToSkills = () => {
    scrollToSection('skills');
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 pt-32 pb-20 lg:pt-40 lg:pb-28"
    >
      <div
        className={`relative max-w-[1200px] mx-auto px-6 sm:px-8 lg:px-10 transition-all duration-700 ease-out ${
          isVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-20 items-center">
          {/* Left column — introduction */}
          <div>
            {/* Availability badge */}
            <div className="mb-8">
              <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" style={{ animationDuration: '2.5s' }} />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Open to Generative AI &amp; AI Engineering opportunities
              </span>
            </div>

            <p className="text-base font-medium text-blue-600 dark:text-blue-400 mb-3">
              Hello, I&rsquo;m
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-slate-50 mb-3">
              Indrani Deshmukh
            </h1>

            <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-700 dark:text-slate-300 mb-6">
              AI Engineer
            </p>

            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-4">
              Building intelligent solutions with an engineering mindset.
            </p>

            <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl mb-8">
              15+ years of software and automation engineering experience, now
              focused on Generative AI, intelligent workflows and reliable AI
              applications.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-8">
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 text-white rounded-lg font-semibold text-sm sm:text-base transition-colors"
              >
                Let&rsquo;s Connect
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-lg font-semibold text-sm sm:text-base transition-colors"
              >
                Explore My Work
              </button>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-2">
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <Github size={20} />
              </a>
            </div>
          </div>

          {/* Right column — professional photograph */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl border border-blue-600/10 dark:border-blue-400/10" />
              <img
                src="/HKHR=-indupic.png"
                alt="Indrani Deshmukh — AI Engineer"
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-3xl object-cover border border-slate-200 dark:border-slate-800 shadow-xl"
              />
            </div>
          </div>
        </div>

        {/* Professional highlights strip */}
        <div className="mt-16 lg:mt-20 border-t border-slate-200 dark:border-slate-800 pt-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-3"
              >
                <span className="flex-shrink-0 mt-2 h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" />
                <p className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-300 leading-snug">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToSkills}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-400 dark:text-slate-600 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
        aria-label="Scroll down"
      >
        <ArrowDown size={20} />
      </button>
    </section>
  );
}

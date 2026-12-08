import { User, Heart, BookOpen, Users, ArrowUpRight } from 'lucide-react';
import { aboutContent } from '../data/content';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export function About() {
  const { ref, isVisible } = useIntersectionObserver();
  const interests = [
    { icon: BookOpen, text: aboutContent.interests[0] },
    { icon: Heart, text: aboutContent.interests[1] },
    { icon: Users, text: aboutContent.interests[2] },
    { icon: User, text: aboutContent.interests[3] },
  ];

  return (
    <section id="about" className="site-section border-t py-24">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          <div className="mb-14 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <p className="type-label mb-4 text-blue-600 dark:text-blue-400">About Me</p>
              <h2 className="type-section-heading max-w-xl text-slate-950 dark:text-white">Engineering depth behind the AI work.</h2>
            </div>
            <p className="type-body max-w-2xl text-slate-600 dark:text-slate-300">{aboutContent.intro}</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="site-card-muted rounded-2xl p-8 sm:p-10">
              <div className="mb-8 flex items-center justify-between">
                <span className="type-label text-slate-500 dark:text-slate-400">Background</span>
                <ArrowUpRight size={20} className="text-blue-600 dark:text-blue-400" />
              </div>
              <p className="type-body max-w-2xl whitespace-pre-line text-slate-700 dark:text-slate-200">{aboutContent.background}</p>
              <div className="mt-10 grid gap-6 border-t border-slate-200 pt-6 dark:border-slate-800 sm:grid-cols-2">
                <div>
                  <p className="text-3xl font-bold text-slate-950 dark:text-white">15+</p>
                  <p className="type-supporting mt-1 text-slate-500 dark:text-slate-400">Years of Engineering Experience</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-950 dark:text-white">AI-First</p>
                  <p className="type-supporting mt-1 text-slate-500 dark:text-slate-400">Current Engineering Focus</p>
                </div>
              </div>
            </div>

            <div className="site-card rounded-2xl p-8 sm:p-10">
              <span className="type-label text-slate-500 dark:text-slate-400">How I Work</span>
              <h3 className="type-card-heading mt-5 text-slate-950 dark:text-white">Reliable by design.</h3>
              <p className="type-body mt-4 text-slate-600 dark:text-slate-300">{aboutContent.philosophy}</p>
              <div className="mt-8 space-y-3">
                {interests.map((interest) => {
                  const Icon = interest.icon;
                  return (
                    <div key={interest.text} className="flex items-center gap-3 border-t border-slate-200 pt-3 dark:border-slate-800">
                      <Icon size={17} className="flex-shrink-0 text-blue-600 dark:text-blue-400" />
                      <span className="type-supporting text-slate-700 dark:text-slate-300">{interest.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

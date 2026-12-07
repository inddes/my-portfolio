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
    <section id="about" className="border-t border-slate-200/80 bg-white py-24 dark:border-slate-800/80 dark:bg-slate-950">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          <div className="mb-14 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">About me</p>
              <h2 className="max-w-xl text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">Engineering depth behind the AI work.</h2>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">{aboutContent.intro}</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 dark:border-slate-800 dark:bg-slate-900 sm:p-10">
              <div className="mb-8 flex items-center justify-between">
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Background</span>
                <ArrowUpRight size={20} className="text-blue-600 dark:text-blue-400" />
              </div>
              <p className="max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-200">{aboutContent.background}</p>
              <div className="mt-10 grid gap-6 border-t border-slate-200 pt-6 dark:border-slate-800 sm:grid-cols-2">
                <div>
                  <p className="text-3xl font-bold text-slate-950 dark:text-white">15+</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Years in software engineering</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-950 dark:text-white">AI-first</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Current direction and focus</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900 sm:p-10">
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">How I work</span>
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">Reliable by design.</h3>
              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">{aboutContent.philosophy}</p>
              <div className="mt-8 space-y-3">
                {interests.map((interest) => {
                  const Icon = interest.icon;
                  return (
                    <div key={interest.text} className="flex items-center gap-3 border-t border-slate-200 pt-3 dark:border-slate-800">
                      <Icon size={17} className="flex-shrink-0 text-blue-600 dark:text-blue-400" />
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{interest.text}</span>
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

import { Briefcase, Code2, Network, Workflow, GitBranch, ShieldCheck, Cloud, TrendingDown, Gauge, ArrowRight, Sparkles } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

interface ExperienceArea { title: string; icon: typeof Code2; points: string[] }

const experienceAreas: ExperienceArea[] = [
  { title: 'Software Engineering & Enterprise Applications', icon: Code2, points: ['Built and maintained enterprise applications using Python and Java', 'Delivered backend services supporting business-critical workflows', 'Owned features end-to-end from design through deployment'] },
  { title: 'API Integration & Microservices', icon: Network, points: ['Designed and developed REST APIs for internal and external consumers', 'Built microservices architecture for modular, scalable systems', 'Integrated disparate systems through API-driven communication'] },
  { title: 'Automation Engineering & Test Automation', icon: Workflow, points: ['Developed automated test frameworks that reduced manual effort', 'Built reusable automation tooling across multiple project teams', 'Reduced API testing cycle time by 30%'] },
  { title: 'CI/CD & Release Engineering', icon: GitBranch, points: ['Built and maintained CI/CD pipelines for reliable, repeatable releases', 'Reduced pipeline failures by 90% through systematic improvements', 'Automated build, test and deployment workflows'] },
  { title: 'Software Quality & Reliability', icon: ShieldCheck, points: ['Owned software quality engineering across the delivery lifecycle', 'Diagnosed and resolved production issues through structured troubleshooting', 'Drove continuous improvement in reliability and maintainability'] },
  { title: 'Cloud Technologies & Deployment', icon: Cloud, points: ['Deployed and managed applications on cloud platforms', 'Used containerization and orchestration for consistent environments', 'Implemented monitoring and observability for production systems'] },
];

const keyAchievements = [{ icon: Gauge, metric: '30%', label: 'Reduction in API testing cycle time' }, { icon: TrendingDown, metric: '90%', label: 'Reduction in pipeline failures' }];

function TimelineEntry({ area, index }: { area: ExperienceArea; index: number }) {
  const { ref, isVisible } = useIntersectionObserver();
  const Icon = area.icon;
  return (
    <article ref={ref} style={{ transitionDelay: `${index * 70}ms` }} className={`relative grid gap-5 border-b border-slate-200 pb-8 transition-all duration-700 last:border-0 dark:border-slate-800 md:grid-cols-[180px_1fr] md:gap-10 md:pb-10 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
      <div className="flex items-start gap-3 md:block">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400 md:mb-4"><Icon size={18} /></span>
        <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">Engineering focus</p><p className="mt-1 text-sm text-slate-500 dark:text-slate-500">Portfolio experience</p></div>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-7">
        <h3 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">{area.title}</h3>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {area.points.map((point) => <li key={point} className="flex items-start gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300"><span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />{point}</li>)}
        </ul>
      </div>
    </article>
  );
}

export function Experience() {
  const { ref, isVisible } = useIntersectionObserver();
  return (
    <section id="experience" className="border-t border-slate-200/80 bg-white py-24 dark:border-slate-800/80 dark:bg-slate-950">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <div ref={ref} className={`mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div><p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Professional experience</p><h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">A career built around reliability.</h2></div>
          <p className="max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-400">Fifteen-plus years across software engineering, automation, quality and cloud delivery. The timeline below reflects the verified experience areas in this portfolio.</p>
        </div>

        <div className="mb-14 rounded-2xl bg-slate-900 p-7 dark:bg-slate-900 sm:p-9">
          <div className="mb-7 flex items-center gap-3 text-slate-300"><Briefcase size={18} className="text-blue-400" /><span className="text-sm font-semibold uppercase tracking-[0.18em]">Measured impact</span></div>
          <div className="grid gap-8 sm:grid-cols-2">
            {keyAchievements.map((achievement) => { const Icon = achievement.icon; return <div key={achievement.label} className="flex items-center gap-4"><div className="rounded-xl bg-blue-950/70 p-3 text-blue-400"><Icon size={23} /></div><div><p className="text-3xl font-bold text-white">{achievement.metric}</p><p className="mt-1 text-sm text-slate-400">{achievement.label}</p></div></div>; })}
          </div>
        </div>

        <div className="relative space-y-8 md:space-y-10 md:before:absolute md:before:bottom-0 md:before:left-[89px] md:before:top-0 md:before:w-px md:before:bg-slate-200 dark:md:before:bg-slate-800">
          {experienceAreas.map((area, index) => <TimelineEntry key={area.title} area={area} index={index} />)}
        </div>

        <div className="mt-14 flex flex-col gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-6 dark:border-blue-900/60 dark:bg-blue-950/30 sm:flex-row sm:items-center sm:p-8"><div className="rounded-xl bg-white p-3 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"><Sparkles size={22} /></div><div className="flex-1"><h3 className="font-bold text-slate-950 dark:text-white">From software engineering to AI engineering</h3><p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">My background in backend engineering, automation and quality now supports a focused move into LLM applications, RAG systems and AI agents.</p></div><ArrowRight size={20} className="hidden text-blue-600 dark:text-blue-400 sm:block" /></div>
      </div>
    </section>
  );
}

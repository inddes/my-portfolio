import { Code2, Server, Network, Boxes, Layers, Terminal, Brain, MessageSquare, Sparkles, Bot, Workflow, Braces, Database, Search, Wrench, Gauge, ShieldCheck, Cloud, GitBranch, Container, TestTube2, Activity, BadgeCheck, Target } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

type SkillLevel = 'established' | 'developing';
interface SkillItem { name: string; icon: typeof Code2 }
interface SkillCategory { title: string; level: SkillLevel; description: string; skills: SkillItem[] }

const skillCategories: SkillCategory[] = [
  { title: 'AI & Generative AI', level: 'developing', description: 'Building practical LLM-powered products through focused personal projects.', skills: [{ name: 'Generative AI', icon: Sparkles }, { name: 'LLMs', icon: Brain }, { name: 'Prompt Engineering', icon: MessageSquare }, { name: 'Conversational AI', icon: Bot }, { name: 'Structured Outputs', icon: Braces }] },
  { title: 'Software & Backend Engineering', level: 'established', description: 'A strong foundation in enterprise applications and production backend systems.', skills: [{ name: 'Python', icon: Code2 }, { name: 'Java', icon: Terminal }, { name: 'FastAPI', icon: Server }, { name: 'Microservices', icon: Boxes }, { name: 'Backend Engineering', icon: Layers }] },
  { title: 'Automation & Quality Engineering', level: 'established', description: 'Engineering workflows that make delivery repeatable, testable and dependable.', skills: [{ name: 'Automated Testing', icon: TestTube2 }, { name: 'Test Automation', icon: Workflow }, { name: 'Software Quality', icon: BadgeCheck }, { name: 'LLM Evaluation', icon: Gauge }] },
  { title: 'Cloud & DevOps', level: 'established', description: 'Delivery practices that support reliable releases and consistent environments.', skills: [{ name: 'Cloud Platforms', icon: Cloud }, { name: 'CI/CD', icon: GitBranch }, { name: 'Docker', icon: Container }, { name: 'Kubernetes', icon: Boxes }] },
  { title: 'APIs & System Integration', level: 'established', description: 'Connecting business systems through clear interfaces and modular services.', skills: [{ name: 'REST API Development', icon: Network }, { name: 'System Integration', icon: Workflow }, { name: 'API Design', icon: Server }, { name: 'Vector Databases', icon: Database }] },
  { title: 'Reliability & Engineering Practices', level: 'developing', description: 'Applying structured engineering thinking to emerging AI systems.', skills: [{ name: 'Monitoring & Observability', icon: Activity }, { name: 'AI Guardrails', icon: ShieldCheck }, { name: 'RAG', icon: Search }, { name: 'AI Agents & Tool Calling', icon: Bot }] },
];

function ExpertiseCard({ category, index }: { category: SkillCategory; index: number }) {
  const { ref, isVisible } = useIntersectionObserver();
  const isEstablished = category.level === 'established';
  return (
    <article ref={ref} style={{ transitionDelay: `${index * 70}ms` }} className={`group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-700 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800 dark:hover:shadow-black/20 sm:p-7 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"><Target size={19} /></div>
        <span className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${isEstablished ? 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300' : 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300'}`}>{isEstablished ? 'Established' : 'Developing'}</span>
      </div>
      <h3 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">{category.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{category.description}</p>
      <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-200 pt-5 dark:border-slate-800 sm:grid-cols-2">
        {category.skills.map((skill) => { const Icon = skill.icon; return <div key={skill.name} className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300"><Icon size={15} className="text-blue-600 dark:text-blue-400" />{skill.name}</div>; })}
      </div>
    </article>
  );
}

export function Skills() {
  const { ref, isVisible } = useIntersectionObserver();
  return (
    <section id="skills" className="border-t border-slate-200/80 bg-slate-50 py-24 dark:border-slate-800/80 dark:bg-slate-900/40">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <div ref={ref} className={`mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div><p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Core expertise</p><h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">A breadth of engineering. A focus on AI.</h2></div>
          <p className="max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-400">Fifteen-plus years of engineering experience, now applied to Generative AI and intelligent applications.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{skillCategories.map((category, index) => <ExpertiseCard key={category.title} category={category} index={index} />)}</div>
      </div>
    </section>
  );
}

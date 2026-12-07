import { useState } from 'react';
import { CheckCircle2, ExternalLink, Github, TrendingUp, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/content';
import { Project } from '../types';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'automation', label: 'Automation' },
  { id: 'orchestration', label: 'Orchestration' },
  { id: 'integration', label: 'Integration' },
  { id: 'fullstack', label: 'Full-Stack' },
];

interface FeaturedProjectData {
  name: string;
  subtitle: string;
  description: string;
  note?: string;
  focusAreas: string[];
  liveUrl?: string;
  githubUrl?: string;
}

const featuredProjects: FeaturedProjectData[] = [
  {
    name: 'Test Copilot',
    subtitle: 'AI-Assisted Test Design Tool',
    description: 'An AI-assisted test design tool that helps transform software requirements and user scenarios into test scenarios and test cases.',
    note: 'Personal proof of concept exploring practical applications of Generative AI in software testing.',
    focusAreas: ['Generative AI', 'AI-assisted test design', 'Test scenarios and test cases', 'Software quality engineering'],
    liveUrl: 'https://testpilot.space/',
    githubUrl: 'https://github.com/inddes/Test-Copilot-App',
  },
  {
    name: 'Life Manual',
    subtitle: 'Conversational AI Application',
    description: 'A conversational AI application featuring a chatbot interface that enables users to interact through natural-language queries. The application uses Natural Language Processing to interpret user messages and AI-powered response generation to produce conversational replies, providing an accessible chat-based interface for interactive engagement.',
    focusAreas: ['Conversational AI', 'Chatbot interface', 'Natural Language Processing', 'AI-powered response generation', 'Interactive user experience'],
    liveUrl: 'https://lifemanual.online/',
    githubUrl: 'https://github.com/inddes/LifeManual-GJ-App',
  },
];

function FeaturedProjectCard({ project, index }: { project: FeaturedProjectData; index: number }) {
  const { ref, isVisible } = useIntersectionObserver();
  return (
    <article ref={ref} style={{ transitionDelay: `${index * 100}ms` }} className={`group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-700 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-slate-200/60 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-800 dark:hover:shadow-black/20 sm:p-8 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
      <div className="mb-8 flex items-start justify-between gap-4"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400"><span className="text-sm font-bold">0{index + 1}</span></div><span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500 dark:border-slate-700 dark:text-slate-400"><CheckCircle2 size={13} className="text-blue-600 dark:text-blue-400" />Completed</span></div>
      <div className="flex-1"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">{project.subtitle}</p><h3 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">{project.name}</h3><p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>{project.note && <p className="mt-4 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{project.note}</p>}<div className="mt-7 flex flex-wrap gap-2">{project.focusAreas.map((area) => <span key={area} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">{area}</span>)}</div></div>
      <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-6 dark:border-slate-800">{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400">Live demo <ArrowUpRight size={15} /></a>}{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white"><Github size={16} />GitHub</a>}</div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { ref, isVisible } = useIntersectionObserver();
  return (
    <article ref={ref} className={`rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-700 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
      <div className="flex items-start justify-between gap-4"><h3 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">{project.title}</h3><span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">{project.category}</span></div>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.shortDescription}</p>
      <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800"><h4 className="flex items-center gap-2 text-sm font-bold text-slate-950 dark:text-white"><TrendingUp size={16} className="text-blue-600 dark:text-blue-400" />Key impact</h4><div className="mt-4 grid grid-cols-2 gap-3">{project.impact.slice(0, 4).map((impact) => <div key={impact.metric} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-800"><p className="text-lg font-bold text-blue-600 dark:text-blue-400">{impact.value}</p><p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{impact.metric}</p></div>)}</div></div>
      <div className="mt-6 flex flex-wrap gap-2">{project.techStack.map((tech) => <span key={tech} className="rounded-full border border-slate-200 px-2.5 py-1 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400">{tech}</span>)}</div>
      <details className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800"><summary className="cursor-pointer text-sm font-semibold text-slate-700 hover:text-blue-600 dark:text-slate-300">View details</summary><div className="mt-4 space-y-4 text-sm text-slate-600 dark:text-slate-400"><div><h5 className="font-semibold text-slate-950 dark:text-white">The Challenge</h5><p className="mt-1">{project.problem}</p></div><div><h5 className="font-semibold text-slate-950 dark:text-white">The Solution</h5><p className="mt-1">{project.solution}</p></div><div><h5 className="font-semibold text-slate-950 dark:text-white">Key Features</h5><ul className="mt-1 list-disc space-y-1 pl-5">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div></div></details>
      {(project.liveUrl || project.githubUrl) && <div className="mt-6 flex gap-3">{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"><ExternalLink size={15} />Live Demo</a>}{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300"><Github size={15} />View Code</a>}</div>}
    </article>
  );
}

export function EarlierWork() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { ref, isVisible } = useIntersectionObserver();
  const filteredProjects = activeCategory === 'all' ? projects : projects.filter((project) => project.category === activeCategory);

  return (
    <div ref={ref} className={`mt-20 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-slate-500">Earlier work</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button key={category.id} onClick={() => setActiveCategory(category.id)} className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${activeCategory === category.id ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950' : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'}`}>
              {category.label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </div>
  );
}

export function Projects() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section id="projects" className="border-t border-slate-200/80 bg-slate-50 py-24 dark:border-slate-800/80 dark:bg-slate-900/40">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <div ref={ref} className={`mb-12 flex flex-col justify-between gap-6 transition-all duration-700 lg:flex-row lg:items-end ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Selected Work</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">Selected Projects.</h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-400">A selection of hands-on projects exploring Generative AI, intelligent automation and practical software engineering.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => <FeaturedProjectCard key={project.name} project={project} index={index} />)}
        </div>
      </div>
    </section>
  );
}

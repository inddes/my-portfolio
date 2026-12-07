import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { contactInfo } from '../data/content';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) window.scrollTo({ top: element.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
  };
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-[1200px] px-6 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[1.3fr_0.7fr_0.8fr]">
          <div><p className="text-xl font-bold tracking-tight text-white">Indrani Deshmukh</p><p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">AI Engineer</p><p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">Building reliable AI products with a production engineering mindset.</p><div className="mt-6 flex gap-2"><a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-lg border border-slate-800 p-2.5 text-slate-400 transition-colors hover:border-blue-700 hover:text-blue-400"><Linkedin size={18} /></a><a href={contactInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-lg border border-slate-800 p-2.5 text-slate-400 transition-colors hover:border-blue-700 hover:text-blue-400"><Github size={18} /></a><a href={`mailto:${contactInfo.email}`} aria-label="Email" className="rounded-lg border border-slate-800 p-2.5 text-slate-400 transition-colors hover:border-blue-700 hover:text-blue-400"><Mail size={18} /></a></div></div>
          <div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Navigate</p><ul className="mt-5 space-y-3">{navLinks.map((link) => <li key={link.id}><button onClick={() => scrollToSection(link.id)} className="text-sm text-slate-400 transition-colors hover:text-white">{link.label}</button></li>)}</ul></div>
          <div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Available for</p><p className="mt-5 text-sm leading-relaxed text-slate-400">AI engineering, Generative AI applications and intelligent workflow opportunities.</p><button onClick={() => scrollToSection('contact')} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300">Start a conversation <ArrowUpRight size={16} /></button></div>
        </div>
        <div className="mt-14 border-t border-slate-800 pt-6 text-sm text-slate-500"><p>© {new Date().getFullYear()} Indrani Deshmukh. All rights reserved.</p></div>
      </div>
    </footer>
  );
}

import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { contactInfo } from '../data/content';
import { Monogram } from './Monogram';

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
    <footer className="site-section border-t">
      <div className="mx-auto max-w-[1200px] px-6 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-[1.3fr_0.7fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <Monogram size={36} className="shrink-0 text-slate-950 dark:text-white" />
              <div>
                <p className="type-card-heading text-slate-950 dark:text-white">Indrani Deshmukh</p>
                <p className="type-label mt-1 text-blue-600 dark:text-blue-400">AI Engineer</p>
              </div>
            </div>
            <p className="type-supporting mt-5 max-w-sm text-slate-600 dark:text-slate-400">Building reliable AI products with a production engineering mindset.</p>
            <div className="mt-6 flex gap-2">
              <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="site-card rounded-lg p-2.5 text-slate-500 transition-colors hover:border-blue-300 hover:text-blue-600 dark:text-slate-400 dark:hover:border-blue-700 dark:hover:text-blue-400"><Linkedin size={18} /></a>
              <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="site-card rounded-lg p-2.5 text-slate-500 transition-colors hover:border-blue-300 hover:text-blue-600 dark:text-slate-400 dark:hover:border-blue-700 dark:hover:text-blue-400"><Github size={18} /></a>
              <a href={`mailto:${contactInfo.email}`} aria-label="Email" className="site-card rounded-lg p-2.5 text-slate-500 transition-colors hover:border-blue-300 hover:text-blue-600 dark:text-slate-400 dark:hover:border-blue-700 dark:hover:text-blue-400"><Mail size={18} /></a>
            </div>
          </div>

          <div>
            <p className="type-label text-slate-500 dark:text-slate-400">Navigate</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => <li key={link.id}><button onClick={() => scrollToSection(link.id)} className="type-supporting text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white">{link.label}</button></li>)}
            </ul>
          </div>

          <div>
            <p className="type-label text-slate-500 dark:text-slate-400">Available For</p>
            <p className="type-supporting mt-5 text-slate-600 dark:text-slate-400">AI engineering, Generative AI applications and intelligent workflow opportunities.</p>
            <button onClick={() => scrollToSection('contact')} className="type-button mt-5 inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">Start a conversation <ArrowUpRight size={16} /></button>
          </div>
        </div>
        <div className="mt-14 border-t border-slate-200 pt-6 dark:border-slate-800"><p className="type-supporting text-slate-500 dark:text-slate-500">© {new Date().getFullYear()} Indrani Deshmukh. All rights reserved.</p></div>
      </div>
    </footer>
  );
}

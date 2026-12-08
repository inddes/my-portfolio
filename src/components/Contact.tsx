import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { contactInfo } from '../data/content';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const contactOptions = [
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: contactInfo.linkedin,
    external: true,
  },
  {
    icon: Mail,
    label: 'Email',
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
    external: false,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'View GitHub Profile',
    href: contactInfo.github,
    external: true,
  },
];

export function Contact() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section id="contact" className="site-section-muted border-t py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 lg:px-10">
        <div ref={ref} className={`transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="type-label mb-4 text-blue-600 dark:text-blue-400">Get In Touch</p>
              <h2 className="type-section-heading mb-4 text-slate-950 dark:text-white">Let&rsquo;s Connect</h2>
              <p className="type-body text-slate-600 dark:text-slate-300">
                I&rsquo;m open to AI Engineering and Generative AI opportunities. I&rsquo;d welcome the opportunity to discuss how my engineering experience could contribute to your team.
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {contactOptions.map((option) => {
              const Icon = option.icon;
              return (
                <a
                  key={option.label}
                  href={option.href}
                  {...(option.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="site-card group flex items-center gap-4 rounded-2xl p-4 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg dark:hover:border-blue-800"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-400 dark:group-hover:bg-blue-900/40">
                    <Icon size={19} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="type-label text-slate-500 dark:text-slate-400">{option.label}</p>
                    <p className="type-supporting mt-1 truncate font-medium text-slate-700 group-hover:text-blue-600 dark:text-slate-300 dark:group-hover:text-blue-400">{option.value}</p>
                  </div>
                  {option.external && <ArrowUpRight size={17} className="flex-shrink-0 text-slate-400 transition-colors group-hover:text-blue-600 dark:text-slate-500 dark:group-hover:text-blue-400" />}
                </a>
              );
            })}
          </div>

          <div className="mt-6 flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" style={{ animationDuration: '2.5s' }} />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <p className="type-supporting">{contactInfo.availability}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

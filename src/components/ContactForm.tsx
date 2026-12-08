import { useState } from 'react';
import {
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let supabaseClient: SupabaseClient | null = null;

function getSupabase(): SupabaseClient | null {
  if (supabaseClient) return supabaseClient;
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  supabaseClient = createClient(url, key);
  return supabaseClient;
}

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) return;

    const supabase = getSupabase();
    if (!supabase) {
      setSubmitError(
        'The contact form is temporarily unavailable. Please try again later or email directly.',
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('contact_submissions').insert({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });

      if (error) throw error;

      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch {
      setSubmitError(
        'Failed to send your message. Please try again or email directly.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="site-card rounded-2xl p-6 shadow-sm sm:p-8"
    >
      {isSubmitted ? (
        <div className="py-12 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
            <CheckCircle2 size={32} />
          </div>
          <h3 className="type-card-heading mb-2 text-slate-900 dark:text-slate-50">
            Message Sent!
          </h3>
          <p className="type-body text-slate-600 dark:text-slate-400">
            Thank you for reaching out. I&rsquo;ll get back to you soon.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div>
            <label htmlFor="name" className="type-supporting mb-2 block font-semibold text-slate-700 dark:text-slate-300">
              Name
            </label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} disabled={isSubmitting} className={`w-full rounded-lg border bg-slate-50 px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-slate-50 dark:focus:ring-blue-400 ${errors.name ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} disabled:opacity-60`} placeholder="Your name" />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="type-supporting mb-2 block font-semibold text-slate-700 dark:text-slate-300">
              Email
            </label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} disabled={isSubmitting} className={`w-full rounded-lg border bg-slate-50 px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-slate-50 dark:focus:ring-blue-400 ${errors.email ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} disabled:opacity-60`} placeholder="your.email@example.com" />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="subject" className="type-supporting mb-2 block font-semibold text-slate-700 dark:text-slate-300">
              Subject
            </label>
            <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} disabled={isSubmitting} className={`w-full rounded-lg border bg-slate-50 px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-slate-50 dark:focus:ring-blue-400 ${errors.subject ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} disabled:opacity-60`} placeholder="How can I help?" />
            {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject}</p>}
          </div>

          <div>
            <label htmlFor="message" className="type-supporting mb-2 block font-semibold text-slate-700 dark:text-slate-300">
              Message
            </label>
            <textarea id="message" name="message" value={formData.message} onChange={handleChange} disabled={isSubmitting} rows={6} className={`w-full resize-none rounded-lg border bg-slate-50 px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-slate-50 dark:focus:ring-blue-400 ${errors.message ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} disabled:opacity-60`} placeholder="Tell me about your project..." />
            {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
          </div>

          {submitError && (
            <div className="flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-700 dark:border-red-700 dark:bg-red-900/20 dark:text-red-300">
              <AlertCircle size={20} className="mt-0.5 flex-shrink-0" />
              <p className="type-supporting">{submitError}</p>
            </div>
          )}

          <button type="submit" disabled={isSubmitting} className="type-button flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-4 text-white shadow-lg transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-blue-500 dark:hover:bg-blue-600">
            {isSubmitting ? <><Loader2 size={20} className="animate-spin" />Sending...</> : <><Send size={20} />Send Message</>}
          </button>
        </div>
      )}
    </form>
  );
}

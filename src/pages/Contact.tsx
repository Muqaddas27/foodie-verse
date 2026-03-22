import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed
} from 'lucide-react';
import Newsletter from '../components/Newsletter';

type ContactFormState = {
  fullName: string;
  email: string;
  department: string;
  subject: string;
  message: string;
};

type ContactTemplate = {
  title: string;
  department: string;
  subject: string;
  message: string;
};

const INITIAL_FORM: ContactFormState = {
  fullName: '',
  email: '',
  department: 'Editorial Team',
  subject: '',
  message: ''
};

const QUICK_TEMPLATES: ContactTemplate[] = [
  {
    title: 'Recipe Question',
    department: 'Editorial Team',
    subject: 'Need help with a recipe step',
    message: 'Hi FoodieVerse team, I am trying one of your recipes and need help with a specific step.'
  },
  {
    title: 'Brand Partnership',
    department: 'Partnerships',
    subject: 'Collaboration inquiry',
    message: 'Hello FoodieVerse, I would like to discuss a potential partnership with your team.'
  },
  {
    title: 'Technical Support',
    department: 'Support Desk',
    subject: 'Website issue report',
    message: 'Hi support team, I found a problem while using the website and would like assistance.'
  }
];

export default function Contact() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');

  const handleFieldChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    if (isSubmitted) {
      setIsSubmitted(false);
    }
  };

  const applyTemplate = (template: ContactTemplate) => {
    setForm((prev) => ({
      ...prev,
      department: template.department,
      subject: template.subject,
      message: template.message
    }));
    setIsSubmitted(false);
  };

  const clearForm = () => {
    setForm(INITIAL_FORM);
    setIsSubmitted(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    // Local success flow until a real backend is connected.
    await new Promise((resolve) => setTimeout(resolve, 900));

    setTicketId(`FV-${Date.now().toString().slice(-6)}`);
    setIsSubmitting(false);
    setIsSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <div className="pt-20">
      <section className="relative overflow-hidden bg-white dark:bg-[#121212] border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 left-0 h-64 w-64 rounded bg-primary/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded bg-secondary/15 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 py-14 md:py-18 relative z-10">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
            <div className="xl:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary mb-4">Contact FoodieVerse</p>
              <h1 className="text-4xl md:text-6xl font-display font-bold text-dark dark:text-white leading-tight max-w-3xl">
                Better Than A Contact Form. This Is Your Kitchen Support Desk.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
                Recipe fixes, partnership requests, media outreach, and technical issues all start here.
                Choose the right lane, send your note, and our team will respond with clear next steps.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="mailto:hello@foodieverse.com"
                  className="inline-flex items-center gap-2 bg-primary text-white px-5 py-3 rounded font-bold hover:bg-secondary transition-colors"
                >
                  <Mail size={18} />
                  Email The Team
                </a>
                <a
                  href="tel:+15551234567"
                  className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-700 text-dark dark:text-white px-5 py-3 rounded font-bold hover:border-primary hover:text-primary transition-colors"
                >
                  <Phone size={18} />
                  Call Support
                </a>
              </div>
            </div>

            <div className="xl:col-span-5">
              <div className="h-full min-h-105 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-dark relative shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1400&auto=format&fit=crop&q=80"
                  alt="FoodieVerse contact studio"
                  className="absolute inset-0 h-full w-full object-cover opacity-70"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/55 to-transparent" />

                <div className="absolute inset-x-0 top-0 p-5 flex justify-between gap-3">
                  <div className="bg-white/90 text-dark px-4 py-3 rounded-2xl">
                    <p className="text-xs uppercase tracking-[0.14em] text-gray-500">Average Reply</p>
                    <p className="text-lg font-bold">Under 24h</p>
                  </div>
                  <div className="bg-white/90 text-dark px-4 py-3 rounded-2xl">
                    <p className="text-xs uppercase tracking-[0.14em] text-gray-500">Open Desk</p>
                    <p className="text-lg font-bold">Mon-Sat</p>
                  </div>
                </div>

                <div className="absolute left-0 right-0 bottom-0 p-6 text-white">
                  <p className="text-sm uppercase tracking-[0.14em] text-white/70 mb-2">Studio Address</p>
                  <h2 className="text-2xl font-display font-bold mb-3">Meet Us In Foodie City</h2>
                  <p className="text-white/80 max-w-sm leading-relaxed mb-4">
                    123 Culinary Lane, Suite 456. Editorial reviews, tasting sessions, and collaboration meetings happen here.
                  </p>
                  <a
                    href="https://maps.google.com/?q=123+Culinary+Lane+Foodie+City"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white text-dark px-4 py-2 rounded font-bold hover:bg-gray-100 transition-colors"
                  >
                    <MapPin size={16} />
                    Open In Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-fafafa dark:bg-[#1a1a1a] transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <aside className="lg:col-span-4 space-y-4">
              <div className="bg-white dark:bg-dark border border-gray-100 dark:border-gray-800 p-6 rounded-2xl shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary mb-3">Choose A Route</p>
                <h2 className="text-2xl font-display font-bold text-dark dark:text-white mb-4">Contact Channels</h2>
                <div className="space-y-3">
                  <a
                    href="mailto:support@foodieverse.com"
                    className="flex items-center justify-between gap-3 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-primary transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 font-bold text-dark dark:text-white">
                      <Mail size={18} className="text-primary" />
                      Email Support
                    </span>
                    <ArrowUpRight size={16} className="text-gray-500" />
                  </a>
                  <a
                    href="tel:+15551234567"
                    className="flex items-center justify-between gap-3 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-primary transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 font-bold text-dark dark:text-white">
                      <Phone size={18} className="text-primary" />
                      Call The Desk
                    </span>
                    <ArrowUpRight size={16} className="text-gray-500" />
                  </a>
                  <a
                    href="https://maps.google.com/?q=123+Culinary+Lane+Foodie+City"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-primary transition-colors"
                  >
                    <span className="inline-flex items-center gap-2 font-bold text-dark dark:text-white">
                      <MapPin size={18} className="text-primary" />
                      Visit The Studio
                    </span>
                    <ArrowUpRight size={16} className="text-gray-500" />
                  </a>
                </div>
              </div>

              <div className="bg-white dark:bg-dark border border-gray-100 dark:border-gray-800 p-6 rounded-2xl shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary mb-3">Open Hours</p>
                <h2 className="text-2xl font-display font-bold text-dark dark:text-white mb-4">When To Reach Us</h2>
                <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                  <p className="inline-flex items-center gap-2"><Clock3 size={16} className="text-primary" /> Mon-Fri: 9:00 AM to 6:00 PM</p>
                  <p className="inline-flex items-center gap-2"><Clock3 size={16} className="text-primary" /> Sat: 10:00 AM to 2:00 PM</p>
                  <p className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-primary" /> Priority routing for editorial, media, and partnerships</p>
                </div>
              </div>

              <div className="bg-dark text-white p-6 rounded-2xl overflow-hidden relative">
                <div className="absolute inset-0 bg-linear-to-br from-primary/30 via-transparent to-secondary/20" />
                <div className="relative z-10">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70 mb-3">Quick Help</p>
                  <h2 className="text-2xl font-display font-bold mb-4">Need An Answer Before You Write?</h2>
                  <div className="grid grid-cols-1 gap-3">
                    <Link
                      to="/faq"
                      className="border border-white/20 px-4 py-3 rounded font-bold hover:bg-white/10 transition-colors"
                    >
                      Browse FAQ
                    </Link>
                    <Link
                      to="/recipes"
                      className="border border-white/20 px-4 py-3 rounded font-bold hover:bg-white/10 transition-colors"
                    >
                      Explore Recipes
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white dark:bg-dark border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-2xl shadow-sm">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary mb-3">Message Form</p>
                    <h2 className="text-3xl font-display font-bold text-dark dark:text-white">Tell Us What You Need</h2>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md">
                    Use a quick template to prefill the message, or write your own request from scratch.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                  {QUICK_TEMPLATES.map((template) => (
                    <button
                      type="button"
                      key={template.title}
                      onClick={() => applyTemplate(template)}
                      className="text-left p-4 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-primary hover:bg-primary/5 transition-colors"
                    >
                      <p className="font-bold text-dark dark:text-white">{template.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{template.department}</p>
                    </button>
                  ))}
                </div>

                {isSubmitted && (
                  <div className="mb-6 flex items-start gap-3 border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10 p-4 rounded-2xl">
                    <CheckCircle2 size={18} className="text-green-600 dark:text-green-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-green-800 dark:text-green-300">Message sent successfully</p>
                      <p className="text-sm text-green-800 dark:text-green-300">Ticket {ticketId} has been created. Our team will respond shortly.</p>
                    </div>
                  </div>
                )}

                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="fullName" className="text-sm font-bold text-dark dark:text-white">Full Name</label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={handleFieldChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded bg-white dark:bg-[#121212] border border-gray-200 dark:border-gray-700 text-dark dark:text-white focus:outline-none focus:border-primary transition-colors"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-bold text-dark dark:text-white">Email Address</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleFieldChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded bg-white dark:bg-[#121212] border border-gray-200 dark:border-gray-700 text-dark dark:text-white focus:outline-none focus:border-primary transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="department" className="text-sm font-bold text-dark dark:text-white">Department</label>
                      <select
                        id="department"
                        name="department"
                        value={form.department}
                        onChange={handleFieldChange}
                        className="w-full px-4 py-3 rounded bg-white dark:bg-[#121212] border border-gray-200 dark:border-gray-700 text-dark dark:text-white focus:outline-none focus:border-primary transition-colors"
                      >
                        <option>Editorial Team</option>
                        <option>Support Desk</option>
                        <option>Partnerships</option>
                        <option>Media Relations</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-bold text-dark dark:text-white">Subject</label>
                      <input
                        id="subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={handleFieldChange}
                        placeholder="What are you reaching out about?"
                        className="w-full px-4 py-3 rounded bg-white dark:bg-[#121212] border border-gray-200 dark:border-gray-700 text-dark dark:text-white focus:outline-none focus:border-primary transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-bold text-dark dark:text-white">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={7}
                      value={form.message}
                      onChange={handleFieldChange}
                      placeholder="Share as much detail as you can so we can help quickly."
                      className="w-full px-4 py-3 rounded bg-white dark:bg-[#121212] border border-gray-200 dark:border-gray-700 text-dark dark:text-white focus:outline-none focus:border-primary transition-colors"
                      required
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded font-bold hover:bg-secondary disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
                    >
                      <Send size={17} />
                      <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={clearForm}
                      className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-700 text-dark dark:text-white px-6 py-3 rounded font-bold hover:border-primary hover:text-primary transition-colors"
                    >
                      Clear Form
                    </button>
                  </div>
                </form>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white dark:bg-dark border border-gray-100 dark:border-gray-800 p-5 rounded-2xl shadow-sm">
                  <Sparkles size={18} className="text-primary mb-3" />
                  <p className="font-bold text-dark dark:text-white mb-1">Clear Routing</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Your message is sorted by department so it reaches the right person immediately.</p>
                </div>
                <div className="bg-white dark:bg-dark border border-gray-100 dark:border-gray-800 p-5 rounded-2xl shadow-sm">
                  <UtensilsCrossed size={18} className="text-primary mb-3" />
                  <p className="font-bold text-dark dark:text-white mb-1">Real Food Editors</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Recipe questions go to the editorial side, not to a generic help inbox.</p>
                </div>
                <div className="bg-white dark:bg-dark border border-gray-100 dark:border-gray-800 p-5 rounded-2xl shadow-sm">
                  <MessageSquareText size={18} className="text-primary mb-3" />
                  <p className="font-bold text-dark dark:text-white mb-1">Actionable Response</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">You get a useful answer with next steps instead of a canned reply.</p>
                </div>
              </div>

              <div className="bg-white dark:bg-dark border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-2xl shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary mb-3">More From Us</p>
                  <h2 className="text-2xl font-display font-bold text-dark dark:text-white">Explore The Rest Of FoodieVerse</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-700 text-dark dark:text-white px-4 py-2 rounded font-bold hover:border-primary hover:text-primary transition-colors"
                  >
                    Meet Our Team
                  </Link>
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-700 text-dark dark:text-white px-4 py-2 rounded font-bold hover:border-primary hover:text-primary transition-colors"
                  >
                    Read Latest Stories
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}


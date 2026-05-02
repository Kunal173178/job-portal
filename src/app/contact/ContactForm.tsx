'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="text-center py-12">
        <div className="text-5xl mb-4">✅</div>
        <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
        <p className="text-muted">We&apos;ll get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium mb-2 text-muted">Name</label>
          <input id="contact-name" type="text" required className="input" placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium mb-2 text-muted">Email</label>
          <input id="contact-email" type="email" required className="input" placeholder="you@example.com" />
        </div>
      </div>
      <div>
        <label htmlFor="contact-subject" className="block text-sm font-medium mb-2 text-muted">Subject</label>
        <input id="contact-subject" type="text" required className="input" placeholder="How can we help?" />
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium mb-2 text-muted">Message</label>
        <textarea id="contact-message" required rows={5} className="input resize-none" placeholder="Tell us more..." />
      </div>
      <button type="submit" className="btn-primary w-full justify-center">
        <span>Send Message</span>
      </button>
    </form>
  );
}

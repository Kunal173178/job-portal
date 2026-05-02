import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactForm from './ContactForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us — HireFlow',
  description: 'Get in touch with the HireFlow team. We are here to help with questions about jobs, hiring, or partnerships.',
};

export default function ContactPage() {
  const contactInfo = [
    { icon: '📧', label: 'Email', value: 'hello@hireflow.com' },
    { icon: '📍', label: 'Office', value: 'San Francisco, CA' },
    { icon: '📞', label: 'Phone', value: '+1 (555) 123-4567' },
  ];

  return (
    <>
      <Navbar />
      <div className="mesh-gradient" />
      <main className="relative z-10 pt-28 pb-20">
        <div className="container max-w-5xl">
          <div className="text-center mb-14">
            <div className="badge badge-primary mb-6">Get in Touch</div>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-muted max-w-lg mx-auto">
              Have a question, feedback, or partnership inquiry? We&apos;d love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-4">
              {contactInfo.map((info, i) => (
                <div key={info.label} className="card animate-fade-in-up" style={{ opacity: 0, animationDelay: `${i * 0.1}s` }}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-xl">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wider">{info.label}</p>
                      <p className="text-sm font-medium text-foreground">{info.value}</p>
                    </div>
                  </div>
                </div>
              ))}

              <div className="card animate-fade-in-up stagger-4" style={{ opacity: 0 }}>
                <h3 className="font-semibold mb-3">Follow Us</h3>
                <div className="flex gap-2">
                  {['X', 'in', 'gh', 'yt'].map((s, i) => (
                    <a key={i} href="#" className="w-10 h-10 rounded-lg border border-border flex items-center justify-center text-muted text-xs font-bold hover:border-primary hover:text-primary-light hover:bg-primary/10 transition-all">
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="card-flat p-8 animate-fade-in-up stagger-2" style={{ opacity: 0 }}>
                <h2 className="text-xl font-semibold mb-6">Send us a message</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

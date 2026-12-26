import { Mail, MapPin, Clock } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact',
  description:
    'Get in touch with the Roamly editorial desk for destination suggestions, guide questions, or collaboration ideas.',
};

const contactInfo = [
  {
    icon: Mail,
    label: 'Editorial Desk',
    value: 'hello@roamly.travel',
    note: 'For destination tips and reader notes',
  },
  {
    icon: MapPin,
    label: 'Studio',
    value: 'Lisbon & Pune',
    note: 'Remote-first team writing across time zones',
  },
  {
    icon: Clock,
    label: 'Response Time',
    value: 'Within 2 business days',
    note: 'Monday through Friday',
  },
];

export default function ContactPage() {
  return (
    <div className="pt-28 sm:pt-32">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-forest mb-3">
            Contact Roamly
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal tracking-tight leading-[1.08]">
            Share a place or send us a note.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            Have a hidden coastal town worth featuring, feedback on a travel
            guide, or a question about slow travel planning? We&rsquo;d love to
            hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-5">
            {contactInfo.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-cream-deep border border-sand rounded-2xl p-6 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-white border border-sand text-forest flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      {item.label}
                    </p>
                    <p className="font-serif text-xl text-charcoal mt-1">
                      {item.value}
                    </p>
                    <p className="text-xs text-muted mt-1">{item.note}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}

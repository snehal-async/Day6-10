'use client';

import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

const initialValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactForm() {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values) => {
    const nextErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (values.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.subject.trim()) {
      nextErrors.subject = 'Please add a subject line.';
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Please write a short message.';
    } else if (values.message.trim().length < 15) {
      nextErrors.message = 'Message should be at least 15 characters.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData(initialValues);
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div
        className="bg-white border border-sand rounded-2xl p-8 sm:p-10 text-center space-y-4"
        role="status"
        aria-live="polite"
      >
        <div className="w-14 h-14 rounded-full bg-forest/10 text-forest flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </div>
        <h2 className="font-serif text-3xl text-charcoal">
          Thank you, {formData.name.trim()}.
        </h2>
        <p className="text-sm sm:text-base text-muted leading-relaxed max-w-md mx-auto">
          Your note regarding{' '}
          <span className="font-medium text-charcoal">
            &ldquo;{formData.subject.trim()}&rdquo;
          </span>{' '}
          has been received. Our editorial desk will follow up at{' '}
          <span className="font-medium text-charcoal">
            {formData.email.trim()}
          </span>{' '}
          within two business days.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-4 inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-sand bg-cream-deep text-charcoal text-sm font-medium hover:border-forest/40 transition-colors cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-sand rounded-2xl p-6 sm:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal mb-2"
          >
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Alex Rivera"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={`w-full px-4 py-3 rounded-xl bg-cream border text-sm text-charcoal placeholder:text-muted/70 focus:outline-none focus:ring-2 transition-all ${
              errors.name
                ? 'border-terracotta focus:border-terracotta focus:ring-terracotta/20'
                : 'border-sand focus:border-forest focus:ring-forest/15'
            }`}
          />
          {errors.name && (
            <p
              id="name-error"
              className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-terracotta-dark"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal mb-2"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="alex@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={`w-full px-4 py-3 rounded-xl bg-cream border text-sm text-charcoal placeholder:text-muted/70 focus:outline-none focus:ring-2 transition-all ${
              errors.email
                ? 'border-terracotta focus:border-terracotta focus:ring-terracotta/20'
                : 'border-sand focus:border-forest focus:ring-forest/15'
            }`}
          />
          {errors.email && (
            <p
              id="email-error"
              className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-terracotta-dark"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal mb-2"
        >
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange}
          placeholder="Destination recommendation or editorial inquiry"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          className={`w-full px-4 py-3 rounded-xl bg-cream border text-sm text-charcoal placeholder:text-muted/70 focus:outline-none focus:ring-2 transition-all ${
            errors.subject
              ? 'border-terracotta focus:border-terracotta focus:ring-terracotta/20'
              : 'border-sand focus:border-forest focus:ring-forest/15'
          }`}
        />
        {errors.subject && (
          <p
            id="subject-error"
            className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-terracotta-dark"
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal mb-2"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about a place we should feature or a trip you are planning..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`w-full px-4 py-3 rounded-xl bg-cream border text-sm text-charcoal placeholder:text-muted/70 focus:outline-none focus:ring-2 transition-all resize-y ${
            errors.message
              ? 'border-terracotta focus:border-terracotta focus:ring-terracotta/20'
              : 'border-sand focus:border-forest focus:ring-forest/15'
          }`}
        />
        {errors.message && (
          <p
            id="message-error"
            className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-terracotta-dark"
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {errors.message}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-muted">
          All fields are required. This demo form validates client-side.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-forest text-cream text-sm font-medium hover:bg-forest-light transition-colors cursor-pointer"
        >
          Send Message
          <Send className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

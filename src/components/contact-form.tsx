'use client';

import Link from 'next/link';
import { useState } from 'react';

import { site } from '@/content/site';

const { form } = site.contact;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (submitted) {
    return (
      <div className="formDone" role="status">
        <div aria-hidden="true" className="formDone__tick">
          ✓
        </div>
        <h2 className="formCard__title" style={{ marginBottom: 12 }}>
          {form.success.title}
        </h2>
        <p
          style={{
            color: 'var(--ink-soft)',
            margin: '0 auto 26px',
            maxWidth: 340,
          }}
        >
          {form.success.body}
        </p>
        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={() => setSubmitted(false)}
        >
          {form.success.again}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (event) => {
        event.preventDefault();
        setError(null);
        setSubmitting(true);

        const formData = new FormData(event.currentTarget);
        const payload = {
          name: formData.get('name'),
          email: formData.get('email'),
          interest: formData.get('interest'),
          message: formData.get('message'),
        };

        try {
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });

          if (!res.ok) {
            throw new Error('Failed to send');
          }

          setSubmitted(true);
        } catch {
          setError(form.error);
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <h2 className="formCard__title">{form.title}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <label className="field">
          <span className="field__label">{form.name.label}</span>
          <input
            className="field__input"
            type="text"
            name="name"
            autoComplete="name"
            required
            placeholder={form.name.placeholder}
          />
        </label>

        <label className="field">
          <span className="field__label">{form.email.label}</span>
          <input
            className="field__input"
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder={form.email.placeholder}
          />
        </label>

        <label className="field">
          <span className="field__label">{form.interest.label}</span>
          <select
            className="field__input"
            name="interest"
            defaultValue={form.interest.options[0]}
          >
            {form.interest.options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">{form.message.label}</span>
          <textarea
            className="field__input"
            name="message"
            rows={4}
            required
            placeholder={form.message.placeholder}
          />
        </label>

        {error && (
          <p className="formCard__error" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn btn--navy btn--block"
          disabled={submitting}
        >
          {submitting ? 'Sending…' : form.submit}
        </button>

        <p className="formCard__note">
          {form.privacy.before}
          <Link href={form.privacy.link.href} className="textLink">
            {form.privacy.link.label}
          </Link>
          {form.privacy.after}
        </p>
      </div>
    </form>
  );
}

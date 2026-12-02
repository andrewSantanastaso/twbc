import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { newsletterEnabled, kitFormAction } from '../lib/newsletter';
import './NewsletterSignup.css';

/**
 * Email signup that posts directly to Kit.
 *
 * A plain HTML form post lands on Kit's generic app.kit.com/forms/success
 * page even with "redirect after subscribing" set in Kit (seen in testing). So we post the way Kit's script does
 * (fetch, asking for JSON) and send the reader to /newsletter?subscribed=1
 * ourselves. If that request fails for any reason (network, CORS, Kit
 * changes), we fall back to a normal form submit, so a signup is never lost:
 * worst case the reader sees Kit's own success page.
 *
 * Props:
 *  - variant: "band" (full-width section, for the home page) or "inline"
 *             (no section wrapper, for the newsletter page).
 */
export default function NewsletterSignup({ variant = 'band' }) {
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  if (!newsletterEnabled) return null;

  const submit = async (e) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    setSending(true);
    setError('');
    let data;
    try {
      const res = await fetch(kitFormAction, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(formEl),
      });
      data = await res.json();
    } catch (err) {
      console.error('Newsletter signup via fetch failed, falling back to form post:', err);
      formEl.submit(); // native submit; skips this handler
      return;
    }
    // Kit answers 200 with { status: "success" } or { status: "failed", errors: { messages: [...] } }.
    if (data?.status === 'success') {
      navigate('/newsletter?subscribed=1');
      return;
    }
    setSending(false);
    setError(data?.errors?.messages?.[0] || 'Something went wrong. Please try again.');
  };

  const form = (
    <form className="nl-form" action={kitFormAction} method="post" onSubmit={submit}>
      <label className="nl-form__label" htmlFor={`nl-email-${variant}`}>
        Email address
      </label>
      <div className="nl-form__row">
        <input
          id={`nl-email-${variant}`}
          className="nl-form__input"
          type="email"
          name="email_address"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        <button className="btn" type="submit" disabled={sending}>
          {sending ? 'Signing you up…' : 'Sign me up'}
        </button>
      </div>
      {error && <p className="nl-form__error" role="alert">{error}</p>}
      <p className="nl-form__fine">
        One email per new episode, plus the monthly TBR. No spam, no spoilers in the subject line, unsubscribe anytime.
      </p>
    </form>
  );

  if (variant === 'inline') return form;

  return (
    <section className="section nl-band">
      <div className="wrap nl-band__inner">
        <div>
          <p className="eyebrow">The newsletter</p>
          <h2>New episodes, straight to your inbox</h2>
          <p className="nl-band__lead">
            An email every time a new episode drops, next month's reading list,
            and the occasional unhinged opinion that didn't make the edit.{' '}
            <Link to="/newsletter">More about it</Link>
          </p>
        </div>
        {form}
      </div>
    </section>
  );
}

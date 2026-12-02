import { Link } from 'react-router-dom';
import { newsletterEnabled, kitFormAction } from '../lib/newsletter';
import './NewsletterSignup.css';

/**
 * Email signup that posts directly to Kit. A normal browser form submit (not
 * fetch) on purpose: it can't break on CORS or a script error, and Kit sends
 * the reader to its confirmation step, then back to /newsletter?subscribed=1
 * once the "redirect after subscribe" URL is set in the Kit form settings.
 *
 * Props:
 *  - variant: "band" (full-width section, for the home page) or "inline"
 *             (no section wrapper, for the newsletter page).
 */
export default function NewsletterSignup({ variant = 'band' }) {
  if (!newsletterEnabled) return null;

  const form = (
    <form className="nl-form" action={kitFormAction} method="post">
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
        <button className="btn" type="submit">Sign me up</button>
      </div>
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

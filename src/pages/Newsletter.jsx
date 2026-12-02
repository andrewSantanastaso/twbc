import { useSearchParams } from 'react-router-dom';
import { ScytheRule } from '../components/Scythe';
import NewsletterSignup from '../components/NewsletterSignup';
import Seo from '../components/Seo';
import { newsletterEnabled } from '../lib/newsletter';
import './pages.css';
import './about.css';

export default function Newsletter() {
  const [params] = useSearchParams();
  const subscribed = params.get('subscribed') === '1';

  return (
    <>
      <Seo
        title="Newsletter"
        description="The Trigger Warnings Book Club newsletter: next month's reading list, an email for every new episode, plus next month's reading list."
        path="/newsletter"
      />
      <section className="about-hero">
        <div className="wrap">
          <p className="eyebrow" style={{ marginBottom: 16 }}>The newsletter</p>
          <h1>{subscribed ? <>You're in.<br />Check your inbox.</> : <>Read along<br />with us.</>}</h1>
        </div>
      </section>

      <section className="section">
        <div className="wrap about-body">
          <div className="about-lead">
            {subscribed ? (
              <p>
                Thanks for signing up! If you haven't already, click the confirmation
                link we just emailed you (check spam if it's hiding). Then you're all set
                for the next episode.
              </p>
            ) : (
              <>
                <p>
                  Every time a new episode drops, you get an email with the book, the
                  link, and a heads-up on what we're reading next. Once a month there's
                  the full reading list too, so you can read along before we talk about it.
                </p>
                <p>
                  Occasionally there's a bonus: a hot take that didn't survive the edit,
                  a book we couldn't stop thinking about, or a WROMANCEL streak worth
                  bragging about.
                </p>
              </>
            )}
            <ScytheRule />
            {newsletterEnabled && !subscribed && <NewsletterSignup variant="inline" />}
            {!newsletterEnabled && <p>Signups open soon. Check back shortly!</p>}
          </div>
        </div>
      </section>
    </>
  );
}

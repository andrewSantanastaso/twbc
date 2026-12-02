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
        description="The Trigger Warnings Book Club newsletter: next month's reading list, new episodes, and bonus hot takes, about once a month."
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
                for next month's TBR.
              </p>
            ) : (
              <>
                <p>
                  About once a month, CJ and Holly send out the next month's reading list
                  so you can read along before the episodes drop, plus a roundup of
                  what's new on the show.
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

// Newsletter signup config.
//
// The newsletter is hosted by Kit (kit.com). Signups are a plain HTML form that
// POSTs straight to Kit: no API key, no serverless function, no JavaScript
// required. Kit handles double opt-in, spam filtering, and unsubscribes.
//
// To turn the signup on, create a form in Kit (Grow > Landing Pages & Forms >
// Create new > Form), then copy the number from its embed code:
//   <form action="https://app.kit.com/forms/1234567/subscriptions" ...>
//                                           ^^^^^^^
// and paste it below. While this is empty, the signup blocks render nothing,
// so the site is safe to deploy before the Kit account exists.
//
// The form ID is not a secret: it is visible in any Kit embed.
export const KIT_FORM_ID = '10275947';

export const newsletterEnabled = KIT_FORM_ID !== '';
export const kitFormAction = `https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`;

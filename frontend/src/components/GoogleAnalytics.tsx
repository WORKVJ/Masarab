/** Google Analytics 4 property of masararabia.com (the client's account, ID confirmed by the client). */
export const GA_MEASUREMENT_ID = 'G-D3EHH6W0QW';

/**
 * Google's standard gtag.js snippet as plain tags in the page <head> (not next/script):
 * Search Console's "verify with Google Analytics" method looks for exactly this in the raw HTML head.
 * Admin-panel visits are not counted: GA's own opt-out flag is set there before the config call.
 * Page changes inside the site are picked up by GA4's enhanced measurement.
 */
export default function GoogleAnalytics() {
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
if (location.pathname.indexOf('/admin') === 0) window['ga-disable-${GA_MEASUREMENT_ID}'] = true;
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`,
        }}
      />
    </>
  );
}

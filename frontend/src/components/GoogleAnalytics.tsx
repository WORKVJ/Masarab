import Script from 'next/script';

/** Google Analytics 4 property of masararabia.com (the client's account). */
export const GA_MEASUREMENT_ID = 'G-D3EHH6W0QW';

/**
 * Google Analytics (gtag.js). Rendered only by the public site's frame (SiteShell), so admin-panel
 * visits are not counted. Page changes inside the site are picked up by GA4's enhanced measurement.
 */
export default function GoogleAnalytics() {
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}

import { Html, Head, Main, NextScript } from "next/document";
import { ANALYTICS_MODES, resolveAnalyticsTagConfig } from "../lib/gtmConfig";

const {
  mode: ANALYTICS_MODE,
  activeGtmId: ACTIVE_GTM_ID,
  activeGa4Id: ACTIVE_GA4_ID,
  loadGtm: LOAD_GTM,
  loadDirectGa4: LOAD_DIRECT_GA4,
} = resolveAnalyticsTagConfig();

export default function Document() {
  return (
    <Html lang="en" className="scroll-smooth">
      <Head>
        {/* Google Consent Mode v2 Defaults (Strict Denied Until User Grants Analytics/Marketing) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              gtag('consent', 'default', {
                analytics_storage: 'denied',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                functionality_storage: 'granted',
                security_storage: 'granted',
                wait_for_update: 500
              });
            `,
          }}
        />

        {/* Mutually Exclusive Analytics Delivery (MODE 1: Direct GA4 fallback | MODE 2: Verified GTM-MHXJLHNC only).
            All unapproved GTM container IDs are rejected in lib/gtmConfig.js and both modes never load simultaneously. */}
        {ANALYTICS_MODE === ANALYTICS_MODES.VERIFIED_GTM && LOAD_GTM && ACTIVE_GTM_ID ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','${ACTIVE_GTM_ID}');
              `,
            }}
          />
        ) : ANALYTICS_MODE === ANALYTICS_MODES.DIRECT_GA4 && LOAD_DIRECT_GA4 && ACTIVE_GA4_ID ? (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${ACTIVE_GA4_ID}`}></script>
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${ACTIVE_GA4_ID}', {
                    send_page_view: false,
                    anonymize_ip: true
                  });
                `,
              }}
            />
          </>
        ) : null}

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
        <meta name="google-site-verification" content="XuetXPhZawkYQinUNS-qbpYv5vrNEV4voDgVVGuAPxQ" />

        {/* Favicon */}
        <link rel="icon" href="/favicon2.png" />
      </Head>
      <body>
        {ANALYTICS_MODE === ANALYTICS_MODES.VERIFIED_GTM && LOAD_GTM && ACTIVE_GTM_ID && (
          <noscript
            dangerouslySetInnerHTML={{
              __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${ACTIVE_GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
            }}
          />
        )}
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

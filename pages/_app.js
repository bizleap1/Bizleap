import Head from "next/head";
import { Playfair_Display, Inter } from "next/font/google";
import "../styles/globals.css";
import AnnouncementBar from "../components/AnnouncementBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FloatingButtons from "../components/FloatingButtons";
import ConsentBanner from "../components/ConsentBanner";
import GlobalSchema from "../components/GlobalSchema";
import { applyConsentToGoogleTags, getConsentState } from "../lib/consent";
import { trackPageView } from "../lib/analytics";
import { useEffect, useSyncExternalStore } from "react";
import Lenis from "lenis";
import { useRouter } from "next/router";

const ANNOUNCEMENT_STORAGE_KEY = "bizleap_seo_bar_dismissed";
let announcementDismissedFallback = false;
const announcementListeners = new Set();

function subscribeAnnouncement(listener) {
  announcementListeners.add(listener);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", listener);
    return () => {
      announcementListeners.delete(listener);
      window.removeEventListener("storage", listener);
    };
  }
  return () => {
    announcementListeners.delete(listener);
  };
}

function getAnnouncementDismissedSnapshot() {
  try {
    return (
      announcementDismissedFallback ||
      window.sessionStorage.getItem(ANNOUNCEMENT_STORAGE_KEY) === "1"
    );
  } catch {
    return announcementDismissedFallback;
  }
}

function getAnnouncementDismissedServerSnapshot() {
  return false;
}

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const isAnnouncementDismissed = useSyncExternalStore(
    subscribeAnnouncement,
    getAnnouncementDismissedSnapshot,
    getAnnouncementDismissedServerSnapshot
  );
  const showAnnouncement = !isAnnouncementDismissed;

  const handleDismissAnnouncement = () => {
    try {
      window.sessionStorage.setItem(ANNOUNCEMENT_STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors (e.g. private mode)
      announcementDismissedFallback = true;
    }
    announcementListeners.forEach((listener) => listener());
  };

  useEffect(() => {
    applyConsentToGoogleTags(getConsentState());
    trackPageView(window.location.pathname || "/");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const handleReducedRouteChange = (url) => {
        trackPageView(url);
      };
      router.events.on("routeChangeComplete", handleReducedRouteChange);
      return () => {
        router.events.off("routeChangeComplete", handleReducedRouteChange);
      };
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = null;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    const handleRouteChange = (url) => {
      trackPageView(url);
      lenis.scrollTo(0, { immediate: true });
    };

    router.events.on("routeChangeComplete", handleRouteChange);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      router.events.off("routeChangeComplete", handleRouteChange);
      lenis.destroy();
    };
  }, [router.events]);

  return (
    <div className={`${playfair.variable} ${inter.variable} font-sans`}>
      <GlobalSchema />
      <Head>
        {/* Primary SEO */}
        <title key="title">Bizleap - The best digital marketing company in Nagpur</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Driven by Design. Backed by Results. Bizleap creates thoughtful design and digital experiences that help businesses grow." key="description" />
        <meta name="robots" content="index, follow" key="robots" />

        {/* Geographic Targeting (Nagpur, Maharashtra) */}
        <meta name="geo.region" content="IN-MH" />
        <meta name="geo.placename" content="Nagpur, Maharashtra" />

        {/* Open Graph (Google / WhatsApp / LinkedIn) */}
        <meta property="og:title" content="Bizleap - The best digital marketing company in Nagpur" key="og:title" />
        <meta
          property="og:description"
          content="Driven by Design. Backed by Results. Thoughtful design and digital experiences that help businesses grow."
          key="og:description"
        />
        <meta property="og:type" content="website" key="og:type" />
        <meta property="og:url" content="https://www.bizleap.in/" key="og:url" />
        <meta
          property="og:image"
          content="https://www.bizleap.in/og-image.png"
          key="og:image"
        />
        <meta property="og:image:width" content="1200" key="og:image:width" />
        <meta property="og:image:height" content="630" key="og:image:height" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
        <meta name="twitter:title" content="Bizleap - The best digital marketing company in Nagpur" key="twitter:title" />
        <meta
          name="twitter:description"
          content="Driven by Design. Backed by Results."
          key="twitter:description"
        />
        <meta
          name="twitter:image"
          content="https://www.bizleap.in/og-image.png"
          key="twitter:image"
        />

        {/* Favicon */}
        <link rel="icon" href="/favicon2.png" />
      </Head>

      {/* Layout */}
      {showAnnouncement && (
        <AnnouncementBar visible={showAnnouncement} onDismiss={handleDismissAnnouncement} />
      )}
      <Navbar topOffset={showAnnouncement} />
      <main className="min-h-screen">
        <Component {...pageProps} />
      </main>
      <Footer />
      <FloatingButtons />
      <ConsentBanner />
    </div>
  );
}

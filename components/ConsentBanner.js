"use client";

import { useState, useSyncExternalStore } from "react";
import {
  getConsentState,
  getConsentServerSnapshot,
  isConsentModalOpen,
  saveConsentPreferences,
  setConsentModalOpen,
  subscribeConsent,
} from "../lib/consent";

function getBannerVisibilitySnapshot() {
  if (typeof window === "undefined") return false;
  const state = getConsentState();
  return !state.decided || isConsentModalOpen();
}

function getBannerServerSnapshot() {
  return false;
}

export default function ConsentBanner() {
  const showBanner = useSyncExternalStore(
    subscribeConsent,
    getBannerVisibilitySnapshot,
    getBannerServerSnapshot
  );
  const currentConsent = useSyncExternalStore(
    subscribeConsent,
    getConsentState,
    getConsentServerSnapshot
  );

  const [showCustomize, setShowCustomize] = useState(false);
  const [analyticsChecked, setAnalyticsChecked] = useState(false);
  const [marketingChecked, setMarketingChecked] = useState(false);

  if (!showBanner) return null;

  const openCustomPanel = () => {
    setAnalyticsChecked(Boolean(currentConsent.analytics));
    setMarketingChecked(Boolean(currentConsent.marketing));
    setShowCustomize(true);
  };

  return (
    <aside
      role="dialog"
      aria-label="Privacy and cookie preferences"
      className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-[70] rounded-2xl bg-[#0B0D12]/95 backdrop-blur-md border border-white/15 p-4 sm:p-5 shadow-2xl text-white print:hidden"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFC000]">
          Privacy Preferences
        </p>
        {currentConsent.decided && (
          <button
            type="button"
            onClick={() => setConsentModalOpen(false)}
            aria-label="Close privacy preferences"
            className="text-xs text-gray-400 hover:text-white px-1.5 py-0.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC000]"
          >
            ✕
          </button>
        )}
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3.5">
        Essential storage stays active for site navigation and form security. Optional analytics and advertising cookies stay off unless you allow them.
      </p>

      {showCustomize && (
        <div className="mb-3.5 space-y-2.5 p-3 rounded-xl bg-black/50 border border-white/10 text-xs">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={analyticsChecked}
              onChange={(e) => setAnalyticsChecked(e.target.checked)}
              className="mt-0.5 accent-[#FFC000]"
            />
            <span>
              <strong className="text-white block">Analytics Measurement</strong>
              <span className="text-gray-400">
                Allows Google Analytics &amp; Clarity usage diagnostics without collecting raw form messages.
              </span>
            </span>
          </label>

          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={marketingChecked}
              onChange={(e) => setMarketingChecked(e.target.checked)}
              className="mt-0.5 accent-[#FFC000]"
            />
            <span>
              <strong className="text-white block">Advertising Measurement</strong>
              <span className="text-gray-400">
                Allows ad conversion attribution signals across campaign channels.
              </span>
            </span>
          </label>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            saveConsentPreferences({ analytics: true, marketing: true });
            setShowCustomize(false);
          }}
          className="px-3.5 py-2 rounded-lg bg-[#FFC000] hover:bg-[#ffcd33] text-black text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Accept All
        </button>

        <button
          type="button"
          onClick={() => {
            saveConsentPreferences({ analytics: false, marketing: false });
            setShowCustomize(false);
          }}
          className="px-3.5 py-2 rounded-lg border border-white/20 hover:border-white/40 text-gray-200 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC000]"
        >
          Essential Only
        </button>

        {!showCustomize ? (
          <button
            type="button"
            onClick={openCustomPanel}
            className="ml-auto text-xs text-gray-400 hover:text-[#FFC000] underline underline-offset-4 px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC000]"
          >
            Customize
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              saveConsentPreferences({
                analytics: analyticsChecked,
                marketing: marketingChecked,
              });
              setShowCustomize(false);
            }}
            className="ml-auto px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC000]"
          >
            Save Choices
          </button>
        )}
      </div>
    </aside>
  );
}

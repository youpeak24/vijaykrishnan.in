import React, { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { filmmaker } from '../../data/filmmaker';
import { trackEvent } from '../../analytics/analytics';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISSED_KEY = 'vk_install_dismissed_v1';
const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;
const SHOW_AFTER_MS = 4000;

const isStandalone = (): boolean =>
  window.matchMedia('(display-mode: standalone)').matches ||
  (navigator as unknown as { standalone?: boolean }).standalone === true;

const isIos = (): boolean =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

const recentlyDismissed = (): boolean => {
  try {
    const at = Number(localStorage.getItem(DISMISSED_KEY));
    return Boolean(at) && Date.now() - at < SNOOZE_MS;
  } catch {
    return false;
  }
};

/**
 * "Install app" popup shown to every visitor on every page.
 * - Chrome, Edge, Samsung Internet (Android and desktop): one-tap install.
 * - iPhone and iPad: Apple has no install API, so it shows the Add to Home Screen steps.
 * Hidden when the site is already installed, and after "Not now" it stays away for 7 days.
 */
const InstallPrompt: React.FC = () => {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (isStandalone() || recentlyDismissed()) return;

    setIos(isIos());

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setVisible(false);
      setDeferred(null);
      trackEvent('pwa_installed');
    };

    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    const timer = window.setTimeout(() => setReady(true), SHOW_AFTER_MS);

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
      window.clearTimeout(timer);
    };
  }, []);

  // Show once the delay has passed and the browser can actually install the site (or it is iOS).
  useEffect(() => {
    if (ready && (deferred || ios)) {
      setVisible(true);
      trackEvent('pwa_prompt_shown');
    }
  }, [ready, deferred, ios]);

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(DISMISSED_KEY, String(Date.now()));
    } catch {
      // Ignore storage errors
    }
  };

  const install = async () => {
    if (!deferred) return;
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    trackEvent('pwa_install_choice', { outcome });
    setDeferred(null);
    if (outcome === 'accepted') setVisible(false);
    else dismiss();
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Install the app"
      className="fixed inset-x-4 bottom-36 z-[95] mx-auto max-w-md border border-ivory/15 bg-cinemaBlack p-4 shadow-2xl print:hidden sm:bottom-28 sm:left-5 sm:right-auto sm:mx-0"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Close"
        className="absolute right-2 top-2 p-1 text-silver transition-colors hover:text-ivory"
      >
        <X size={16} />
      </button>

      <div className="flex items-start gap-3 pr-6">
        <img src="/logo/vk-224.webp" width={44} height={44} alt="" className="h-11 w-11 shrink-0 rounded-full border border-gold/40 object-cover" />
        <div className="min-w-0">
          <p className="font-display text-lg leading-tight tracking-wide text-ivory">Install {filmmaker.nameShort}</p>
          {deferred ? (
            <p className="mt-1 font-body text-xs leading-snug text-silver">Add the site to your home screen for quick access, like an app.</p>
          ) : (
            <p className="mt-1 font-body text-xs leading-snug text-silver">
              Tap <Share size={12} className="mx-0.5 inline align-text-bottom" aria-label="Share" /> in your browser, then choose <strong className="text-ivory">Add to Home Screen</strong>.
            </p>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3">
        {deferred && (
          <button type="button" onClick={install} className="btn-primary px-4 py-2 text-xs">
            <Download size={14} />
            Install app
          </button>
        )}
        <button type="button" onClick={dismiss} className="font-body text-xs uppercase tracking-widest text-silver transition-colors hover:text-ivory">
          Not now
        </button>
      </div>
    </div>
  );
};

export default InstallPrompt;

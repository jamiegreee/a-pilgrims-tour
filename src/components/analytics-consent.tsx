'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useSyncExternalStore } from 'react';
import { GA_ID } from '@/lib/site';

// Google Analytics loads only after the visitor accepts it. The choice is kept in the
// browser, and "Cookie choices" in the footer clears it so the question is asked again.
const KEY = 'analytics-consent';
const CHANGED = 'analytics-consent-changed';
type Choice = 'granted' | 'denied' | 'unset';

// Used when the browser blocks storage, so that a choice still lasts for the visit.
let fallback: Choice = 'unset';

function read(): Choice {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'granted' || value === 'denied' ? value : fallback;
  } catch {
    return fallback;
  }
}

function save(choice: Choice) {
  fallback = choice;
  try {
    if (choice === 'unset') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
  } catch {}
  window.dispatchEvent(new Event(CHANGED));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHANGED, onChange);
    window.removeEventListener('storage', onChange);
  };
}

function removeAnalyticsCookies() {
  const domains = ['', `; domain=${location.hostname}`, `; domain=.${location.hostname.replace(/^www\./, '')}`];
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0];
    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
    for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}

export function CookieChoices({ className }: { className?: string }) {
  function reset() {
    const wasGranted = read() === 'granted';
    save('unset');
    if (wasGranted) {
      removeAnalyticsCookies();
      // Reload so that the analytics script already on the page stops running.
      location.reload();
    }
  }
  return <button type="button" onClick={reset} className={className}>Cookie choices</button>;
}

export function AnalyticsConsent() {
  // null while rendering on the server, so the banner never flashes for people who have chosen.
  const choice = useSyncExternalStore<Choice | null>(subscribe, read, () => null);

  if (choice === 'granted') {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>
      </>
    );
  }
  if (choice !== 'unset') return null;

  const button = 'min-h-11 flex-1 rounded-md border border-slate-deep/30 bg-white px-5 py-2 text-sm font-medium text-slate-deep transition-colors hover:bg-card sm:flex-none';
  return (
    <section aria-label="Cookie choices" className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-deep/15 bg-parchment px-6 py-4 shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-slate-deep">
          May we use Google Analytics cookies to see how people use this site? It works the same if you say no.{' '}
          <Link href="/privacy#cookies" className="underline underline-offset-4">Read more</Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button type="button" className={button} onClick={() => save('denied')}>No thanks</button>
          <button type="button" className={button} onClick={() => save('granted')}>Accept</button>
        </div>
      </div>
    </section>
  );
}

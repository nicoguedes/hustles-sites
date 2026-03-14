'use client';

import { useEffect } from 'react';
import * as Sentry from '@sentry/browser';

// Map site names to their Sentry DSNs.
const SENTRY_DSNS: Record<string, string> = {
  calcfree: 'https://762dced5b70ef6d6d965b12b6764238b@o4511045071470592.ingest.us.sentry.io/4511045103321088',
  slimpdf: 'https://3f4306c6c8f9b4864d353700e7f56abe@o4511045071470592.ingest.us.sentry.io/4511045103452160',
  geradorfacil: 'https://05b4c05f8b0c1f9fba58b621cc3549d7@o4511045071470592.ingest.us.sentry.io/4511045103517696',
  calculepro: 'https://7bf88cbbc1e523afc012821a2b2f4c9b@o4511045071470592.ingest.us.sentry.io/4511045103648768',
  custokm: 'https://0850ca59e682abe8b4209b4f21be9dd1@o4511045071470592.ingest.us.sentry.io/4511045103779840',
  vidtweak: 'https://da8a029833a0070cc61b04e80a06549b@o4511045071470592.ingest.us.sentry.io/4511045103845376',
};

let initialized = false;

export function SentryInit({ site }: { site: string }) {
  useEffect(() => {
    const dsn = SENTRY_DSNS[site];
    if (initialized || !dsn) return;

    Sentry.init({
      dsn,
      environment: window.location.hostname.includes('pages.dev') ? 'preview' : 'production',
      sampleRate: 1.0,
      tracesSampleRate: 0,
      beforeSend(event) {
        if (window.location.hostname === 'localhost') return null;
        return event;
      },
    });

    Sentry.setTag('site', site);
    initialized = true;
  }, [site]);

  return null;
}

/** Call this in catch blocks to send errors to Sentry */
export function captureError(err: unknown, context?: Record<string, string>) {
  console.error(err);
  if (context) {
    Sentry.withScope((scope) => {
      for (const [key, value] of Object.entries(context)) {
        scope.setTag(key, value);
      }
      Sentry.captureException(err instanceof Error ? err : new Error(String(err)));
    });
  } else {
    Sentry.captureException(err instanceof Error ? err : new Error(String(err)));
  }
}

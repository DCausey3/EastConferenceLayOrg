
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: "https://dc63a6cbc80e4706de25885df17f2a08@o4511683556343808.ingest.us.sentry.io/4511683562962944",
  tracesSampleRate: 1,
  debug: false,
});
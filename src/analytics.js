import posthog from 'posthog-js';

// The PostHog project key: public, safe to commit. Nothing is sent while it
// is empty, or in development.
const POSTHOG_KEY = 'phc_sd3FPwQaKjqAVPmMXe2uA8m2CqZtme67YkLjQfaaCfPN';
const POSTHOG_HOST = 'https://us.i.posthog.com';

const isOn = Boolean(POSTHOG_KEY) && !import.meta.env.DEV;

if (isOn) {
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    // A random id is kept beside the saved game, so a player's visits are
    // joined into one history. It says nothing about who they are.
    persistence: 'localStorage',
    person_profiles: 'always',
    // Only the events named in the game are sent.
    autocapture: false,
    capture_pageview: false,
    capture_pageleave: false,
    capture_performance: false,
    capture_exceptions: false,
    capture_dead_clicks: false,
    capture_heatmaps: false,
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_flags: true,
    disable_external_dependency_loading: true,
  });
}

// Events that move a player forward. The latest is kept on their profile as
// "progress", so the list of players shows how far each one got.
const MILESTONES = [
  'game_started',
  'intro_finished',
  'date_found',
  'all_dates_found',
  'accusation_solved',
  'second_letter_read',
  'cross_opened',
  'tray_solved',
  'game_finished',
];

function profileFor(event, properties) {
  // Coming back to a saved game is not a step.
  if (!MILESTONES.includes(event) || properties.returning) return null;
  const profile = { progress: event };
  if (event === 'game_started') profile.dates_found = 0;
  if (event === 'date_found') profile.dates_found = properties.dates_found;
  return profile;
}

const visitStart = Date.now();
const counts = {};

// Counts something within this visit, and returns the new count.
export const tally = name => (counts[name] = (counts[name] ?? 0) + 1);
export const tallied = name => counts[name] ?? 0;

// The last event sent, so leaving the page can say how long after it.
let lastEvent = null;
let lastEventAt = visitStart;

// Sends one event. In development it is only written to the console.
// options.beacon: sent even as the page closes.
export function track(event, properties = {}, options = {}) {
  const data = {
    ...properties,
    visit_minutes: Math.round((Date.now() - visitStart) / 6000) / 10,
  };
  const profile = profileFor(event, properties);
  if (profile) data.$set = profile;
  lastEvent = event;
  lastEventAt = Date.now();
  if (import.meta.env.DEV) console.debug('[analytics]', event, data);
  if (isOn)
    posthog.capture(
      event,
      data,
      options.beacon ? { transport: 'sendBeacon' } : undefined
    );
}

// Leaving the page: how long after the last event, which tells a player who
// left from one whose screen stopped responding with the tab still open.
window.addEventListener('pagehide', () => {
  const event = lastEvent;
  const seconds = Math.round((Date.now() - lastEventAt) / 1000);
  track(
    'page_left',
    { last_event: event, seconds_since: seconds },
    { beacon: true }
  );
});

// Errors in the game's code: the message and where in the code, nothing about
// the player. At most five a visit, so one fault repeating cannot flood.
let errorsSent = 0;
function reportError(message, source, line, column) {
  if (errorsSent >= 5) return;
  errorsSent += 1;
  track('game_error', {
    message: String(message ?? 'unknown').slice(0, 300),
    file: String(source ?? '')
      .split('/')
      .pop()
      .split('?')[0],
    line,
    column,
    after_event: lastEvent,
  });
}
window.addEventListener('error', event =>
  reportError(
    event.error?.message ?? event.message,
    event.filename,
    event.lineno,
    event.colno
  )
);
window.addEventListener('unhandledrejection', event =>
  reportError(event.reason?.message ?? event.reason, 'promise')
);

// The language the game is shown in, sent with every event from now on.
export function setLocaleProperty(locale) {
  if (isOn) posthog.register({ locale });
}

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

// Sends one event. In development it is only written to the console.
export function track(event, properties = {}) {
  const data = {
    ...properties,
    visit_minutes: Math.round((Date.now() - visitStart) / 6000) / 10,
  };
  const profile = profileFor(event, properties);
  if (profile) data.$set = profile;
  if (import.meta.env.DEV) console.debug('[analytics]', event, data);
  if (isOn) posthog.capture(event, data);
}

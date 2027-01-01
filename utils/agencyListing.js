// Which companies have dropped off the DOE list.
// The daily refresh stamps scraped_at on every company DOE still lists and never deletes, so a dropped company keeps an old stamp.

const MISSED_HOURS = 70; // three daily refreshes, less a little drift in start time
const MAX_DROPPED = 5; // more than this at once is a broken refresh, not companies leaving the list

/** ISO time before which a company counts as dropped, or null when none should be treated as dropped. */
export function droppedBefore(stamps) {
  const times = stamps.map((s) => Date.parse(s)).filter(Number.isFinite);
  if (!times.length) return null;
  const cutoff = Math.max(...times) - MISSED_HOURS * 3600 * 1000;
  const dropped = times.filter((t) => t < cutoff).length;
  return dropped > 0 && dropped <= MAX_DROPPED ? new Date(cutoff).toISOString() : null;
}

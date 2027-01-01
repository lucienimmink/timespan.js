/**
 * Format milliseconds as a localized duration, using `Intl.DurationFormat`.
 *
 * Returns an empty string for `0` and for values that are not finite.
 */
export default function timeSpan(
  mseconds: number,
  humanize = false,
  locale = 'en-GB',
): string {
  if (!mseconds || !Number.isFinite(mseconds)) return '';

  const total = Math.trunc(mseconds / 1000);
  const duration = {
    days: Math.trunc(total / 86400),
    hours: Math.trunc(total / 3600) % 24,
    minutes: Math.trunc(total / 60) % 60,
    seconds: total % 60,
  };

  if (humanize) {
    return new Intl.DurationFormat(locale, {
      style: 'short',
      // Without this, anything shorter than a second would be an empty string
      secondsDisplay: total ? 'auto' : 'always',
    }).format(duration);
  }

  return new Intl.DurationFormat(locale, {
    style: 'digital',
    hours: '2-digit',
    // Keep the hours next to days: '1 day, 00:05:00', not '1 day:05:00'
    hoursDisplay: duration.days || duration.hours ? 'always' : 'auto',
  }).format(duration);
}

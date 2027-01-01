# @addasoft/timespan

Format milliseconds as human-readable strings.

> [!WARNING]
> This package is deprecated and no longer maintained. Use [`Intl.DurationFormat`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DurationFormat) instead, which is part of the web platform. See [how to replace this package](#without-this-package).

Version 2.0.0, the last release, is a thin wrapper around `Intl.DurationFormat`.

## Install

```bash
pnpm add @addasoft/timespan
```

Requires a browser with `Intl.DurationFormat` (all major browsers since March 2025) or Node.js 23 or newer.

## Use

```javascript
import timespan from '@addasoft/timespan';

const HOUR = 1000 * 60 * 60;

timespan(1000); // '00:01'
timespan(HOUR); // '01:00:00'
timespan(25 * HOUR); // '1 day, 01:00:00'

// humanized
timespan(HOUR, true); // '1 hr'

// in any locale, default is 'en-GB'
timespan(25 * HOUR, true, 'nl-NL'); // '1 dag, 1 uur'
```

`0` and values that are not finite return an empty string.

## Without this package

```javascript
const seconds = Math.trunc(ms / 1000);

new Intl.DurationFormat('en-GB', { style: 'short' }).format({
  days: Math.trunc(seconds / 86400),
  hours: Math.trunc(seconds / 3600) % 24,
  minutes: Math.trunc(seconds / 60) % 60,
  seconds: seconds % 60,
});
```

## Upgrading from 1.x

- Requires `Intl.DurationFormat`; older browsers and Node.js versions need 1.x.
- Days are separated from the time: `1 day, 01:00:00` instead of `1 day01:00:00`. Hours are always shown next to days.
- Humanized output includes seconds, uses the separators and plurals of the locale, and no longer starts with a space.
- Every locale the runtime supports works, instead of only English and Dutch. Some locales use non-breaking spaces.
- The TypeScript source and `translations.js` are no longer part of the package.

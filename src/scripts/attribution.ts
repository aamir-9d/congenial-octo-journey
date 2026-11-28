/**
 * Click-ID capture.
 *
 * Reads the ad-platform click identifiers off the landing URL and keeps them in
 * a first-party cookie for 90 days, so a form submitted three weeks after the
 * click still carries the click that earned it. Every submission — form and
 * booking alike — attaches this payload.
 *
 * This is the exact mechanic the page sells under "Web-to-App Attribution".
 * Running it on ourselves is the point.
 *
 * Click IDs and campaign tags on the link are kept regardless of consent: they
 * are first-party, written to our own cookie, and used only to attribute a form
 * the visitor chooses to submit. A visit with neither writes nothing until the
 * visitor agrees. Tag firing is gated too — see consent.ts.
 */

const COOKIE = 'e2e_attr';
const MAX_AGE_DAYS = 90;

/** Every click ID the ad platforms we buy on hand back. */
const CLICK_IDS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'li_fat_id', 'ttclid'] as const;
const UTMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

export type Attribution = Partial<Record<(typeof CLICK_IDS)[number], string>> &
  Partial<Record<(typeof UTMS)[number], string>> & {
    /** First touch: written once, never changed. */
    first_seen?: string;
    landing_page?: string;
    referrer?: string;
    /** This visit: rewritten each time a new visit starts (see VISIT_GAP_MS). */
    visit_at?: string;
    visit_landing?: string;
    visit_referrer?: string;
    /** Last page view, to tell a new visit from the next page of this one. */
    active_at?: string;
  };

/** A gap this long between page views starts a new visit (GA4 uses the same). */
const VISIT_GAP_MS = 30 * 60 * 1000;

function readCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]!) : null;
}

function writeCookie(name: string, value: string, days: number): void {
  const maxAge = days * 24 * 60 * 60;
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
}

export function getAttribution(): Attribution {
  const raw = readCookie(COOKIE);
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Attribution) : {};
  } catch {
    // A malformed cookie is worth nothing; start clean rather than throwing on
    // every page load.
    return {};
  }
}

/**
 * Merge whatever is on this URL into the stored attribution.
 *
 * A fresh click ID overwrites the stored one — the most recent click is the
 * one that gets the credit. First-touch context (when we first saw them, where
 * they landed, who referred them) is written once and then left alone.
 *
 * "This visit" (visit_at, visit_landing, visit_referrer) is rewritten when a
 * new visit starts: after 30 minutes without a page view, or on arrival from
 * another site or with a click ID or campaign tag on the link. So an enquiry
 * carries both how the person first found us and how they came back.
 */
export function captureAttribution(): Attribution {
  const params = new URLSearchParams(location.search);
  const stored = getAttribution();
  const next: Attribution = { ...stored };
  let tagged = false;

  for (const key of [...CLICK_IDS, ...UTMS]) {
    const value = params.get(key);
    if (value && value !== next[key]) {
      next[key] = value.slice(0, 512);
      tagged = true;
    }
  }

  const agreed = /(?:^|; )e2e_consent=[^;]*analytics_storage%22%3A%22granted/.test(document.cookie);
  if (!next.first_seen && !tagged && !agreed) return next;

  const now = new Date();
  const iso = now.toISOString();
  const page = location.pathname + location.search;
  // Only an external referrer tells us anything.
  const ref = document.referrer;
  const external = ref && !ref.startsWith(location.origin) ? ref.slice(0, 512) : '';

  if (!next.first_seen) {
    next.first_seen = iso;
    next.landing_page = page;
    next.referrer = external;
  }

  const last = next.active_at ? Date.parse(next.active_at) : NaN;
  const idle = !Number.isFinite(last) || now.getTime() - last > VISIT_GAP_MS;
  if (!next.visit_at || idle || tagged || external) {
    next.visit_at = iso;
    next.visit_landing = page;
    next.visit_referrer = external;
  }
  next.active_at = iso;

  writeCookie(COOKIE, JSON.stringify(next), MAX_AGE_DAYS);
  return next;
}

/** True when at least one paid click identifier is on record. */
export function hasPaidClick(attr: Attribution = getAttribution()): boolean {
  return CLICK_IDS.some((k) => Boolean(attr[k]));
}

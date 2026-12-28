/** Languages shared by the marketing site and the editor. */
export const languages = ['it', 'en'] as const

/**
 * Public origin of the editor, used by the calls to action.
 *
 * Set `PUBLIC_APP_URL` to the deployed editor origin; in development it falls
 * back to the Vite dev server.
 */
const configuredAppHref = import.meta.env.PUBLIC_APP_URL

// Fail the production build instead of shipping a localhost link
if (import.meta.env.PROD && configuredAppHref === undefined) {
  throw new Error(
    'PUBLIC_APP_URL must be set when building the site (see apps/site/.env.example)',
  )
}

/** Origin of the deployed editor. */
export const appHref = configuredAppHref ?? 'http://localhost:5173/'

/** A language the site is translated into. */
export type Language = (typeof languages)[number]

/** Navigation and footer copy for one language. */
export interface SiteCopy {
  /** Label of the call to action that opens the editor. */
  readonly appCta: string
  /** Absolute URL of the editor. */
  readonly appHref: string
  /** Label of the privacy notice link. */
  readonly privacy: string
  /** Absolute path of the privacy notice. */
  readonly privacyHref: string
  /** Label of the FAQ page link in the footer. */
  readonly faq: string
  /** Short label of the FAQ page link in the navigation. */
  readonly faqShort: string
  /** Absolute path of the FAQ page. */
  readonly faqHref: string
  /** Absolute path of the landing page. */
  readonly homeHref: string
  /** Accessible name of the main navigation. */
  readonly navLabel: string
  /** Name of the other language, used as the switch label. */
  readonly languageName: string
  /** Accessible label of the theme toggle in light mode. */
  readonly themeToDark: string
  /** Accessible label of the theme toggle in dark mode. */
  readonly themeToLight: string
  /** Short statement rendered in the footer. */
  readonly footerNote: string
}

/** Site chrome copy, keyed by language. */
export const ui = {
  it: {
    appCta: 'Apri l’app',
    appHref,
    privacy: 'Informativa privacy',
    privacyHref: '/informativa/',
    faq: 'Domande frequenti',
    faqShort: 'FAQ',
    faqHref: '/faq/',
    homeHref: '/',
    navLabel: 'Navigazione principale',
    languageName: 'English',
    themeToDark: 'Passa al tema scuro',
    themeToLight: 'Passa al tema chiaro',
    footerNote: 'Nessun cookie, nessun tracciamento, nessun account.',
  },
  en: {
    appCta: 'Open the app',
    appHref,
    privacy: 'Privacy notice',
    privacyHref: '/en/privacy/',
    faq: 'FAQ',
    faqShort: 'FAQ',
    faqHref: '/en/faq/',
    homeHref: '/en/',
    navLabel: 'Main navigation',
    languageName: 'Italiano',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    footerNote: 'No cookies, no tracking, no account.',
  },
} as const satisfies Record<Language, SiteCopy>

/**
 * Read the language a URL is served in.
 *
 * Italian is the default and has no prefix; every other locale lives under
 * `/<locale>/`.
 *
 * @param url - URL being rendered.
 * @returns The locale matching the path, or the default locale.
 */
export function getLangFromUrl(url: URL): Language {
  // Read the first path segment as a candidate locale
  const [, firstSegment] = url.pathname.split('/')

  // Fall back to the default locale for unprefixed paths
  return languages.find((language) => language === firstSegment) ?? 'it'
}

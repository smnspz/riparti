import type { Language } from '../i18n/ui'

/** Locales used by the site's number and currency formatting. */
const LOCALES: Record<Language, string> = {
  it: 'it-IT',
  en: 'en-IE',
}

/** Cached euro formatters, one per site language. */
const euroFormatters: Record<Language, Intl.NumberFormat> = {
  it: new Intl.NumberFormat(LOCALES.it, {
    style: 'currency',
    currency: 'EUR',
  }),
  en: new Intl.NumberFormat(LOCALES.en, {
    style: 'currency',
    currency: 'EUR',
  }),
}

/**
 * Format integer cents as a euro amount.
 *
 * @param cents - Amount in euro cents.
 * @param language - Language whose number format is used.
 * @returns The amount with the euro symbol and two decimals.
 */
export function formatEuros(cents: number, language: Language): string {
  return euroFormatters[language].format(cents / 100)
}

/**
 * A passenger in the sample trip used by the landing page.
 */
export interface DemoPassenger {
  /** Stable identifier referenced by the legs. */
  readonly id: string
  /** Name shown in the demo. */
  readonly name: string
  /** Route palette index used for this passenger's line. */
  readonly color: number
}

/**
 * One leg of the sample trip used by the landing page.
 */
export interface DemoLeg {
  /** Stable identifier for the leg. */
  readonly id: string
  /** Localised name of the departure stop. */
  readonly from: string
  /** Localised name of the arrival stop. */
  readonly to: string
  /** Fuel plus tolls for the whole leg, in integer cents. */
  readonly costCents: number
  /** Identifiers of the passengers riding this leg. */
  readonly riders: readonly string[]
}

/** Passengers in the sample Rome → Bologna → Florence trip. */
export const DEMO_PASSENGERS: readonly DemoPassenger[] = [
  { id: 'alice', name: 'Alice', color: 1 },
  { id: 'bob', name: 'Bob', color: 3 },
  { id: 'carol', name: 'Carol', color: 4 },
]

/** Sample trip legs, with exact integer-cent costs. */
export const DEMO_LEGS: readonly Omit<DemoLeg, 'from' | 'to'>[] = [
  { id: 'rome-bologna', costCents: 4200, riders: ['alice', 'bob'] },
  { id: 'bologna-florence', costCents: 2400, riders: ['alice', 'carol'] },
]

/** Localised names of the sample stops and legs. */
export const DEMO_LABELS: Record<
  Language,
  {
    readonly stops: readonly [string, string, string]
    readonly legs: readonly [string, string]
    readonly trip: string
  }
> = {
  it: {
    stops: ['Roma', 'Bologna', 'Firenze'],
    legs: ['Roma – Bologna', 'Bologna – Firenze'],
    trip: 'Roma → Firenze',
  },
  en: {
    stops: ['Rome', 'Bologna', 'Florence'],
    legs: ['Rome – Bologna', 'Bologna – Florence'],
    trip: 'Rome → Florence',
  },
}

/**
 * Build the localised sample legs used by the page and the demo.
 *
 * @param language - Language used for the stop names.
 * @returns The sample legs with their localised endpoints.
 */
export function demoLegs(language: Language): readonly DemoLeg[] {
  // Initializations
  const { stops } = DEMO_LABELS[language]

  // Join the shared costs to the localised stop names
  return DEMO_LEGS.map((leg, index) => ({
    ...leg,
    from: stops[index] ?? '',
    to: stops[index + 1] ?? '',
  }))
}

/**
 * Split an integer amount of cents into equal shares.
 *
 * The first shares receive one extra cent when the amount does not divide
 * evenly, so the returned shares always add up to the input amount.
 *
 * @param totalCents - Amount to split, in integer cents.
 * @param shareCount - Number of shares, greater than zero.
 * @returns One amount per share, in input order.
 */
export function splitCents(totalCents: number, shareCount: number): number[] {
  // Guard against an empty leg so the demo can never divide by zero
  if (shareCount <= 0) {
    return []
  }

  // Compute the base share and the cents left over
  const baseShare = Math.floor(totalCents / shareCount)
  const remainder = totalCents - baseShare * shareCount

  // Give one extra cent to the first shares until the remainder is used up
  return Array.from(
    { length: shareCount },
    (_, index) => baseShare + (index < remainder ? 1 : 0),
  )
}

/**
 * Compute every passenger's total from a set of legs and riders.
 *
 * @param passengers - The passengers that may ride the legs.
 * @param legs - The legs, with the passengers riding each one.
 * @returns Per-passenger totals, per-leg share amounts, and the trip total.
 */
export function computeTotals(
  passengers: readonly DemoPassenger[],
  legs: readonly DemoLeg[],
): {
  byPassenger: Record<string, number>
  byLeg: number[][]
  totalCents: number
} {
  // Initializations
  const byPassenger: Record<string, number> = Object.fromEntries(
    passengers.map((passenger) => [passenger.id, 0]),
  )
  let totalCents = 0

  // Split each leg and accumulate its shares
  const byLeg = legs.map((leg) => {
    totalCents += leg.costCents
    const shares = splitCents(leg.costCents, leg.riders.length)
    leg.riders.forEach((passengerId, index) => {
      byPassenger[passengerId] =
        (byPassenger[passengerId] ?? 0) + (shares[index] ?? 0)
    })
    return shares
  })

  return { byPassenger, byLeg, totalCents }
}

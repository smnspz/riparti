# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Any group sharing a car: friends on weekend or holiday drives, colleagues
carpooling, couples and families on long trips. Passengers often join or leave
along the way, so the person organising the trip has to work out who owes what
without a shared spreadsheet or an argument. The job happens on a phone, often
just before or just after the drive.

## Product Purpose

Riparti calculates each passenger's share of fuel and tolls leg by leg, in exact
integer cents, then turns the result into a link the group can read and pay
from. Success means the organiser stops doing mental arithmetic and nobody has
to trust a number they cannot see broken down.

## Positioning

The split follows the route, not a flat division of the bill: every leg knows
who was actually in the car, so a passenger who joins halfway pays only for the
stretches they rode. Amounts are calculated in whole cents, so the shares always
add up to the trip total exactly. It runs with no account, no server and no
cookies: the trip travels inside the link.

## Operating Context

- The organiser declares the passengers, then adds the legs of the trip.
- Each leg carries its own distance, fuel consumption, fuel price, tolls and
  round-trip flag, because these change from leg to leg.
- Address search builds the route; the editor compares the fastest route with a
  toll-free alternative when one exists.
- Passengers are ticked per leg, so the same person can ride one stretch and
  skip another.
- The result shows the trip total, each passenger's total, and the per-leg
  breakdown with fuel and toll shares.
- The trip is shared as a URL containing the map and the split; recipients open
  a read-only summary with no account.
- If the payer has a PayPal.Me handle, each passenger's request can open
  PayPal.Me with the amount already filled in. Riparti does not process
  payments.
- The interface is Italian and English, and the trip is stored in the browser.

## Capabilities and Constraints

- Fuel is priced from the effective distance, doubled on a round trip; tolls
  are doubled too. Each leg total is rounded once to integer cents and split
  equally, with leftover cents assigned to the first passengers.
- Routing and the map use OpenStreetMap data and the Valhalla routing service.
- The editor starts with a sample Rome → Florence trip, three passengers and
  one leg.
- No account, no cookies, no tracking and no backend trip storage.
- The marketing site is bilingual, Italian by default and English under `/en/`,
  and links to the editor through `PUBLIC_APP_URL`.
- Do not invent users, testimonials, press, benchmarks, pricing or payment
  capabilities. There is no subscription and no payment processing.

## Brand Commitments

- Name: Riparti.
- Voice: plain, practical and honest. It explains the arithmetic instead of
  selling an attitude; no hype, no gamification, no financial claims.
- Existing visual identity is binding: teal primary, Bricolage Grotesque for
  headings, Instrument Sans for body copy, crisp cards, map-style numbered leg
  badges and per-leg route colours, light and dark themes.
- Italian and English are equal, first-class languages.

## Evidence on Hand

- Working editor at `apps/app` and landing/legal site at `apps/site`.
- Real sample trip: Rome → Florence, Alice/Bob/Carol, one leg.
- Real interface states and screenshots under `.playwright-mcp/`.
- No testimonials, case studies, press mentions, usage numbers or customer
  logos exist. Future work must not fabricate them.

## Product Principles

1. Fairness follows the route: pay for the legs you actually ride.
2. Trust through arithmetic: show the breakdown and make the shares add up.
3. Privacy is the default: no account, no cookies, no server-side trip.
4. Clarity before cleverness: the result should be readable by every passenger.
5. It must work one-handed on a phone, in the car, with poor attention.

## Accessibility & Inclusion

Semantic headings and landmarks, keyboard-operable controls, visible focus,
light and dark themes, sufficient contrast, reduced-motion support, and touch
targets of at least 44px on coarse pointers.

# Saturdays website redesign: design

Date: 2026-12-14
Status: waiting for Omar's approval

## Intent

Rebuild the look of saturdayseg.com so more people come to the café in Ard El Golf. Stronger colours,
purposeful motion, a design that stands out when shared, and better visibility in Google and in AI
answers (ChatGPT, Perplexity, Gemini, Google AI Overviews).

Main action of the page: **come by** (Get directions). Talabat stays as the second action.

## Goals

- First screen answers in five seconds: what it is (specialty coffee and matcha bar), where (Ard El Golf,
  Nasr City), whether it is open now, how to get there.
- Brand colours pushed to full strength: terracotta brick, matcha green, gold, warm cream.
- Motion that adds something: one hero entrance, one scroll moment, hover and press feedback.
- Local SEO and AEO: complete structured data (café, menu with prices, FAQ), answer-shaped FAQ,
  updated `llms.txt`, a proper share image.
- Stays fast: LCP under 1 s on desktop as today, no layout shift.

## Non-goals

- No framework, no build step, no new hosting. Stays one static `index.html` on GitHub Pages.
- No new sections the café cannot back with facts (no events, no loyalty programme, no team page).
- No Arabic version in this round (needs Arabic copy from the owner).

## Anti-goals (failure even if it works)

- Invented facts: no made-up reviews, numbers, awards, parking, wifi or seating claims.
- Stock photos shown as if they were the Saturdays café.
- Motion that makes the page slow or nervous on a phone, or ignores reduced motion.
- Losing what already works: real Google reviews, crawlable menu, accessibility of tabs and nav.

## Constraints

- Real data only: address 15 Al Mahrouki St, phone 015 57897297, daily 9 AM to 9 PM, 5.0 from 21 Google
  reviews, prices from Talabat. Real contact data stays on the page (Omar's rule beats the skill's
  placeholder rule).
- Photos: only the Talabat drink photos exist (hotlinked from deliveryhero.io). No photos of the room.
- Accessibility: WCAG AA contrast, 44px targets, keyboard tabs, skip link, reduced motion.

## Approaches

1. **Redesign inside the current single file (picked by Omar).** Fast, safe, keeps speed and SEO.
2. Rebuild with Astro and GSAP. More motion power, needs a build and a new deploy path. Too heavy for a
   one-page café site.
3. Brand-new poster-style identity. Most striking, but leaves the existing brand. Not without Omar.

## Direction

- **Product:** a neighbourhood specialty coffee and matcha bar in Ard El Golf for people who want a
  good drink and a calm hour.
- **Character:** sunny, unhurried, a little playful.
- **World:** a Saturday morning in Cairo: warm terracotta walls, matcha green, gold light, paper cups.
- **Moments:** (1) the hero, a bold colour field with the drinks as large photographs;
  (2) the menu, the drink photos big and colourful, matcha in green, coffee in brick.
- **Signature:** a live "Open now / Opens 9 AM" pill computed from the real hours in Cairo time, used in
  the nav and the visit block only.

## Design

- **Palette (my call):** brick `#B8432F`, deep brick `#7A2A1E`, espresso `#2B1712`, matcha `#5E8C2A`,
  gold `#F4B63F`, cream `#FBF1DE`, paper `#FFF9EE`. Contrast checked to AA for every text pair.
- **Type (my call):** keep Shantell Sans for logo and big headings (brand), Instrument Sans for text.
  Fewer weights, no uppercase tracked labels.
- **Layout:** same sections in the same order (hero, about, menu, photos, reviews, FAQ, visit), each
  about one screen. Nav button becomes "Get directions"; Talabat moves to second place.
- **Hero:** headline plus place line, open-now pill, two actions (Get directions, See the menu),
  rating chip; on the right a large photo composition of three signature drinks. No floating loop.
- **Motion (my call):** hero enters once on load; one scroll moment in the photo section (drinks slide
  past as you scroll, CSS scroll-driven where supported, still otherwise); hover lift 2px on cards,
  photo zoom 1.03 in frame, button press; marquee kept but pausable and off under reduced motion.
  No fade-in on every card.
- **SEO / GEO / AEO:** Menu schema with sections, items and EGP prices; FAQ grown with answers from
  facts already known (price range, matcha flavours, dine-in/takeaway/delivery, how to get there from
  Heliopolis); `sameAs` gets Instagram and the Google Maps place once Omar confirms the URLs;
  a 1200x630 share image; `llms.txt` and sitemap updated.

## Left to the builder

Exact spacing values, component markup, scroll-moment implementation, image sizes per breakpoint.

## Open with Omar

- Instagram (or TikTok) URL of Saturdays, for `sameAs` and a follow link.
- Own photos of the café room or counter, if any exist; otherwise the page uses only drink photos.

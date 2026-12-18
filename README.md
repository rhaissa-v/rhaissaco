# rhaissa.co — Product leadership, mentoring & advisory [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

A bilingual site for my 1:1 mentoring, focused product sessions, and advisory work with founders and companies.

**Live:** [rhaissa.co](https://rhaissa.co) · **Repo:** [github.com/rhaissa-v/rhaissaco](https://github.com/rhaissa-v/rhaissaco) · **Built with:** [Lovable](https://lovable.dev) · **Refined by hand:** copy, information architecture, and product decisions.

---

## Why this repo exists

I'm a Principal Consultant in Product Leadership at Modus Create (since 2026), with 10+ years shipping digital products, and I'm increasingly working as an **AI builder** — using AI tooling to go from idea to shipped product fast, with product judgment guiding every decision.

This site is a small, honest example of that. The interesting part isn't the code — it's the *decisions*. This README documents how I thought about the problem, so you can see the reasoning, not just the result.

## The build: AI-assisted, product-led

I built the first version in **Lovable** and then refined it by hand. I'm transparent about that on purpose: knowing *which* tool to reach for and *what to change after it generates* is the skill, not typing every line from scratch.

What Lovable helped with: scaffolding, responsive layout, component structure, and deployment.

What I owned: the story, the order, the offers, and the words. I also connected the domain and the services behind the booking and request flows: Google Calendar, Gmail, Google Sheets, and Stripe.

## Product decisions I made

These are the calls that mattered more than any line of code:

**Storytelling order — proof before offer.** The homepage opens with my positioning, then shows experience, recognition, and selected work before the ways to work together, mentee reviews, and a closing invitation. My intention is to give visitors context before asking them to choose a service. There is also an early link for people ready to book.

**Selected work as editorial logo panels.** Each brand logo appears alongside its role, context, and supporting details in a full-width scroll chapter. Modus Create comes first, followed by Quqo, two iFood projects, Google, Netflix, and Bradesco Next. LALA and Festival MDP appear separately in Recognition & speaking. Modus Create is kept deliberately brief for now.

**Speaking grounded in the event.** The Festival MDP card refers to the November 2026 event in São Paulo and links to the [LinkedIn post](https://www.linkedin.com/feed/update/urn:li:activity:7530736009056251905/). Its English and Portuguese descriptions focus on the shared stage, courage, vulnerability, and influence, without adding unverified results.

**Each service explains method + deliverable, not just topics.** Early drafts listed themes ("bring anything: career, growth, interview prep"). That describes *what* but not *how* or *what you leave with*. I rewrote each service around a fixed spine — For whom · What I do · How I work · What you leave with — because the value of mentoring is the structure, and the site should show it.

**Method framed as adaptive.** For 1:1 mentoring I made the method explicitly flexible (structured tools such as STAR stories or a trade-off map, depending on the problem), with room for an exploratory, provocation-led part when the goal is finding the real problem statement. This matches how I actually work and widens the audience beyond product/tech.

**Positioning tuned for market weight.** The hero balances executive credibility (scale, metrics) with a human, approachable tone. Availability is stated plainly — sessions run 19:30–20:30, São Paulo time — without framing the work as an after-hours hobby, which would undercut its value.

**Built the booking flow into the site.** Rather than link out to a separate scheduling page, I use **Google Calendar** to check availability and create invites, and **Stripe** to take payment. Prices are shown in USD first because this site is aimed mainly at people outside Brazil. General Mentoring and Product Strategy are each $60 for a 60-minute session — the hourly baseline every offer is priced from — shown against $65 (8% OFF). Leadership Sessions (three sessions) are $160, shown against $175 (9% OFF). All three are currently paused, and the prices and discounts stay on display so the logic behind them holds when booking reopens. The booking page also offers a USD/BRL currency selector.

**Bilingual by design.** The platform runs in **English and Portuguese** end to end — not just the marketing copy, but the whole experience — so mentees from either audience feel the product was built for them, not translated as an afterthought.

**Social proof curated by hand.** I didn't auto-pull testimonials. I read through my reviews and history across **LinkedIn**, **ADPList**, and **GrowthMentor**, and selected the ones that best show how I work. Having my own site lets visitors book and pay here rather than depend on a mentoring platform for that step.

**Boundaries stated before payment.** Sessions happen only where there is no conflict of interest and no breach of an active NDA with my current partners. Both parties keep shared information confidential and act in good faith. If any incompatibility is found, the session will not take place and payment will be refunded in full via Stripe. The legal note appears in the advisory request form, and the booking page has a required acknowledgement checkbox — the conditions have to be accepted before payment.

**Keep the offer visible when capacity is full.** All four offers are currently paused: Leadership Sessions and Advisory due to capacity, and General Mentoring and Product Strategy while scheduling is closed through March 31, 2027. Each card shows the same sign — price with its crossed-out original and discount, "Paused due to current capacity", and a disabled "Currently unavailable" button. Instead of deleting the offers, the page keeps the full context and shows a disabled button with a short explanation — so a company or mentee with a real need knows the door exists, and why it is closed right now.

## Architecture & booking flow

The booking journey is intentionally short and self-contained:

1. When booking is open, a visitor chooses General Mentoring ($60, down from $65; one 60-minute call) or Product Strategy ($60, down from $65; one 60-minute call). Leadership Sessions ($160, down from $175; three 60-minute calls) are paused and not bookable. Open first-call slots are held after business hours by design (19:30–20:30, São Paulo time), displayed in the visitor's local timezone, bookable up to 4 weeks ahead with at least 36 hours' notice. Scheduling is currently closed through March 31, 2027: no slots are offered before then, the booking page says so, and the General Mentoring and Product Strategy cards switch to the paused sign on their own, returning to the booking button once the closed period ends. The form asks for name, a valid email, the company you work for (required), and LinkedIn (optional). Calendar availability and existing reservations are checked before checkout.
2. Stripe Checkout collects payment in USD or BRL while the chosen time is held for 15 minutes.
3. Once payment is verified, the booking is finalized and a Google Calendar invitation with a Meet link is sent to the guest. I receive a separate booking notification. For a three-call package, we arrange the remaining two calls together.
4. The visitor sees their session details and meeting link on the `/booked` confirmation page.

This removes the manual back-and-forth that usually happens on mentoring platforms and gives me full ownership of the relationship.

## Advisory requests

Alongside the three session offers, the site has a fourth: **Tailored Advisory**, a light-touch engagement for companies and founders — a few hours a week, with a custom scope rather than a fixed price. New requests are paused due to current capacity (as are Leadership Sessions bookings), so the button is completely disabled with an explanation on the card. The underlying `/partnership` page remains in place with full context and a paused form (Full name · Email · Company you work for · "How can I help you?", all required; LinkedIn optional), ready to reopen when capacity allows.

Instead of relying on a Google Form embed, submissions are handled on the site:

1. The request is validated (Zod) and stored in the database.
2. The site attempts to send me a **Gmail notification**, with the requester's address as Reply-To.
3. It also attempts to **append the request to a Google Sheet** for a structured, exportable list.

The visitor always sees the confirmation once the request is saved; notification issues are logged on my side instead of being shown to them, so a saved lead never looks lost.

Why this way: I get the exact workflow I wanted from Google Forms (collect + review answers from my Gmail account) while keeping the visitor on my own site, in my design system, bilingual.

## Public snapshot

This public repository contains the current source and this English README in a single snapshot commit. It excludes private environment files, credentials, repository metadata, internal planning files, installed dependencies, and generated build output. The private development repository retains its history. The public snapshot does not automatically publish changes to the live website.

## Project structure

```
src/
  content/           # Copy in EN and PT + i18n helpers
  routes/            # TanStack Start file-based routes
  components/        # Shared UI components
  lib/               # Server functions, booking logic, Stripe helpers
  integrations/      # Backend client and auth helpers
  styles.css         # Tailwind v4 theme and tokens
```

## Stack

- **TanStack Start** — full-stack React framework with server functions
- **React 19** + **TypeScript**
- **Tailwind CSS v4** + **shadcn/ui** components
- **Lovable Cloud** — backend and database
- **Google Calendar API** — availability checks and event creation
- **Gmail** — notifications to me for paid bookings and advisory requests
- **Google Sheets** — a second channel for logging advisory requests
- **Stripe** — USD or BRL payment checkout for bookable sessions

## What I'd do next

- Add **Pix** as a payment method alongside Stripe, to make booking effortless for the Brazilian audience.
- Make the booking process clearer for first-time mentees.
- A/B test the hero headline.
- Grow this into a small portfolio of AI-built projects, each documented like this one.

---

Built and maintained by **Rhaissa V.** (aka Ray) — Product Leader · Mentor · Advisor.
[rhaissa.co](https://rhaissa.co) · [LinkedIn](https://www.linkedin.com/in/rhaissavitor/)

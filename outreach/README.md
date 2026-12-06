# AI Workflow Lab: Copilot training outreach campaign

Goal: book paid Microsoft Copilot training (workshops and 4-week cohorts) with non-technical teams, mainly UK firms of 20 to 300 staff. Everything here is built to stay legal: no scraping, no LinkedIn automation, no cold email to sole traders or partnerships, and an opt-out in every message.

## What's in here

| Folder | What it is | Built by |
|---|---|---|
| `research/market-research.md` | Copilot pricing and adoption, 15 competitors, buyers, offer prices, gaps we can own | Research agent |
| `compliance/compliance-playbook.md` | PECR, UK GDPR, other countries, LinkedIn and Microsoft brand rules, LIA template, pre-send checklist | Compliance agent |
| `leads/target-accounts.csv` + `README.md` | 108 UK organisations with a public buying signal (67 direct, 23 partners, 18 associations) | Leads agent |
| `copy/` | 3 cold email sequences, LinkedIn playbook and 12 posts, 50-prompt lead magnet, landing pages, partner pitches, call script | Copy agent |
| `content/content-plan.md` + `linkedin-calendar.csv` | 6-week plan from 7 Dec, 15 video scripts, 10 SEO titles, paid test, weekly targets | Content agent |

## The plan in one picture

Three engines running together, all pointing at one free webinar on **Thursday 14 January 2027** ("Copilot Quick Wins", 45 minutes):

1. **Partners and associations (biggest reach per hour).** One chamber of commerce or trade body webinar puts you in front of hundreds of members with their permission. One Microsoft reseller (MSP) referral deal gives you a steady flow of clients who already bought licences. Start with Phoenix Software, TSG, Stridon, Air IT, then CIPD, ICAEW, National Housing Federation and the chambers already running Copilot sessions (see the lead list).
2. **Cold email to companies, done properly.** Only limited companies, LLPs and public bodies, only role-relevant work emails, 20 to 40 a day per inbox while warming up, using the sequences in `copy/cold-email-sequences.md`. Lead with the "you bought licences, nobody's using them" angle for firms with a signal.
3. **Founder content on LinkedIn, plus manual outreach.** 5 posts a week, comment on buyers' posts, 15 to 20 hand-written connection requests a day. Every post points to the webinar or the 50-prompt PDF.

## Launch checklist (do these in order)

### Before anything goes out (this week)
- [ ] Sort the brand footprint. The research couldn't find AI Workflow Lab online, and a Telegram channel and a Contra freelancer use near-identical names. Get a one-page site and a LinkedIn company page live, and check the name at Companies House, the domain and the UK trade mark register.
- [ ] Set up a separate sending domain (e.g. `try-aiworkflowlab.com`) with SPF, DKIM and DMARC. Warm it for 2 to 3 weeks before cold sending.
- [ ] Fill in the Legitimate Interests Assessment in the compliance playbook and keep it on file.
- [ ] Add the Article 14 privacy notice, your postal address and the one-click unsubscribe to the email footer.
- [ ] Fill every `[placeholder]` in `copy/` (prices, booking link, your name, results).
- [ ] Turn `copy/lead-magnet-prompts.md` into a PDF and put it behind a sign-up form with an unticked consent box.
- [ ] Set up the webinar sign-up page from `copy/landing-page.md`.

### Week of 7 December
- [ ] Start posting from `content/linkedin-calendar.csv`. Week 1 is already in TryPost as drafts for your review.
- [ ] Send the chamber and association pitch (`copy/partner-and-association-pitches.md`) to the 10 A-priority associations. December is a good time because they're planning their Q1 events.
- [ ] Send the MSP partner pitch to the 7 A-priority partners.

### 21 December to 3 January
- Light posting only. No cold email (it will just get buried).

### From 4 January
- [ ] Start cold email sequence 1 to the A-priority direct accounts after checking each source link and finding a role-relevant contact the legal way (see `leads/README.md`).
- [ ] Run the "new year, new tools" LinkedIn push and the small paid test (about £600 to £900).
- [ ] Webinar on 14 January. Follow up with every attendee within 24 hours, offering the free 20-minute Copilot usage check.

## Weekly numbers to watch
Taken from the content plan, so treat them as starting guesses and reset after week 2: emails sent, reply rate (aim for 5% or more), unsubscribe and spam complaints (stop and fix if spam goes over 0.1%), webinar sign-ups, calls booked and proposals sent.

## Things to check before you rely on them
- Some agents couldn't open every source page, so a few stats and lead signals are from search results only. They're marked "(unverified)" or "verify". Click the link before quoting anything to a prospect.
- Some posts and emails talk about "teams we speak to" or "what we see in training sessions". Only use those lines if they're true for you. If not, rewrite them as "what I'm seeing". Advertising rules (CAP code) treat made-up experience as misleading.
- The 12 January post needs a real client story, shared with permission.
- Have a solicitor turn the MSP referral outline into a proper contract.

This is guidance, not legal advice.

# Target account list

File: `target-accounts.csv` (108 organisations)

This is an organisation-level list of UK target accounts for AI Workflow Lab's Microsoft Copilot training. It has no named individuals and no personal contact details.

## What is in it

| Segment | Count | What it means |
|---|---|---|
| direct | 67 | Organisations that might buy Copilot training for their own staff |
| partner | 23 | Microsoft partners, MSPs and resellers that sell Copilot licences or readiness work and may want an end-user training partner |
| association | 18 | Membership bodies, professional bodies, chambers of commerce and sector networks that run member events, webinars or CPD |

| Priority | direct | partner | association | Total |
|---|---|---|---|---|
| A | 14 | 7 | 10 | 31 |
| B | 31 | 13 | 7 | 51 |
| C | 22 | 3 | 1 | 26 |

## How the list was built

1. Web searches (December 2026) of public sources only: company and council websites, press releases, Microsoft customer stories, trade press (Law Gazette, Legal Futures, Inside Housing, ITPro, Digital Health and others), public job adverts, council committee papers, LGA case studies, privacy notices and event listings.
2. We looked for a clear buying signal, mostly from 2026, such as:
   - a public Microsoft 365 Copilot rollout, pilot or privacy notice
   - a job advert for an AI adoption, Copilot, digital skills or systems trainer role
   - a governance step such as an AI policy or a pause pending review
   - for associations, a Copilot or AI event, course or report for members
3. Each row records what we found, the source URL and the date shown in the source. If the source gave no date, the row says "not stated in source; verify". Nothing was invented. If a signal could not be tied to a source, the organisation was left out.
4. Some organisations sit outside the 50 to 2,000 staff target range, for example large councils, NHS trusts and national firms. They are included because the signal is strong, but most are graded B or C.

### Limits you should know about

- Our tools could only see search results, not the full pages. A few sites could not be opened at all. Every URL came from a live search index, but **spot-check the source before using it in outreach**, especially rows marked "verify".
- Staff sizes are rough bands from general knowledge, marked "approx". Check them on the organisation's website or Companies House / Charity Commission filings.
- The `public_contact_route` column gives each organisation's main website. Use the published contact page or generic enquiries address found there. We did not guess email addresses.
- Some signals are about AI generally rather than Copilot by name. The `notes` column says so where that applies.

## Columns

| Column | Meaning |
|---|---|
| organisation | Organisation name |
| sector | Sector or type |
| approx_size | Rough headcount band |
| country | England, Wales, Scotland or UK-wide |
| signal | What we found, in plain words |
| signal_source_url | Where we found it |
| signal_date | Date shown in the source, or "not stated in source; verify" |
| likely_buyer_title | Job title most likely to own the budget. A title only, never a named person |
| public_contact_route | Organisation website for its published contact page or generic enquiries address |
| priority | A, B or C (see below) |
| segment | direct, partner or association |
| notes | Context, incumbent suppliers, procurement notes |

## What the priorities mean

- **A**: Right size (roughly 50 to 2,000 staff), recent and specific signal (usually 2026), and a clear training need with no obvious incumbent trainer. For partners and associations, a direct fit with our offer and audience. Start here.
- **B**: Good signal, but one of these applies: larger than target, signal undated or more general, or a partner or trainer already involved.
- **C**: Weaker, older or indirect signal, very large organisation, or an established in-house or third-party training programme. Keep for later or for nurture.

## Public sector, universities and NHS

Rows for councils, regulators, universities and NHS bodies say so in `notes`. These buyers usually purchase through frameworks or formal quotes (for example Crown Commercial Service, G-Cloud, university purchasing consortia, Scottish frameworks, or NHS-approved frameworks). Check the route before sending a proposal. Most NHS trusts received central Copilot licence allocations under the NHS England programme announced in June 2026, so training demand there is likely to come through national or framework routes.

## Top 10 A-priority accounts to start with

These are direct buyers in the target size range with recent, specific signals.

1. **Saxon Weald** (housing association): Copilot already live in 28 customer-facing inboxes (June 2026).
2. **St Basils** (housing charity): paused Copilot pending a governance review (June 2026). Lead with safe-use training.
3. **Incommunities** (housing association): Copilot-supported complaint handling (July 2026).
4. **Look Ahead Care, Support and Housing**: Copilot business case proven, moving to Copilot Studio.
5. **Cifas**: Copilot pilot complete with use cases identified for scaling.
6. **Co-op Legal Services**: hired an AI Adoption and Implementation Manager (early 2026).
7. **SA Law**: completed a firm-wide Copilot rollout (2026).
8. **CM Murray**: rolled out Copilot (2026); small firm, suits a workshop format.
9. **Stevens & Bolton**: hiring a Copilot Studio Developer to build firm-wide copilots (June 2026).
10. **Cotswold District Council**: cabinet approved an AI strategy and staff AI policy (April 2026).

Next in line: Freebridge Community Housing, Bates Wells, Spelthorne Borough Council and Birkbeck. For partners, start with Phoenix Software, TSG, Stridon and Air IT. For associations, start with CIPD, ICAEW, the National Housing Federation and the chambers already running Copilot webinars (Lincolnshire, Thames Valley, East Midlands).

## How to enrich the list legally

The list stops at organisation level on purpose. To find the right person:

- **Manual lookup on public pages.** Check the organisation's own website (leadership or team pages, annual reports, press releases). Note the role, and use only the published business contact route.
- **Generic routes first.** Use the published contact form, switchboard or generic address (for example enquiries@ or partnerships@) and ask to be put in touch with the person who owns staff training or digital adoption.
- **Compliant data vendors.** If you buy contact data, use a UK GDPR compliant vendor that documents its lawful basis and sources, honours opt-outs, and screens against TPS / CTPS for calls. Keep a record of where each contact came from.
- **Partners and associations.** Ask for introductions, speaking slots or co-hosted webinars rather than buying member lists.
- **Do not** scrape LinkedIn or any other site, guess email address patterns, or collect personal (non-work) contact details.

## Compliance: individual contacts

Any named individual or personal contact detail added later **must go through the compliance checklist in `outreach/compliance/compliance-playbook.md` before any outreach**. This covers lawful basis (usually legitimate interests, with a recorded assessment), PECR rules for electronic marketing (corporate subscribers versus sole traders and partnerships), a clear opt-out in every message, suppression list checks, and keeping a record of the data source. Do not add personal data to `target-accounts.csv` itself. Keep it in the CRM, where it can be managed and deleted on request.

## Keeping it fresh

Signals age quickly. Re-check each source before outreach, move rows down a priority if the signal is over 12 months old, and add new signals with their source URL and date in the same format.

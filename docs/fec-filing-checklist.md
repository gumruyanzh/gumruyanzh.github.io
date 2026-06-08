# FEC Filing Checklist — Zhirayr Gumruyan for Congress 2028

**Status:** Open. Pending FEC registration. Donation processing locked until complete.
**Owner:** Candidate (Zhirayr Gumruyan) + appointed Treasurer + FEC compliance counsel.
**Updated:** 2026-06-08

This is an INTERNAL checklist and is NOT served by the website. Not for public distribution. The donate page is locked until the items in this file are completed and reviewed by counsel.

---

## Filing path overview

Federal candidates for U.S. House have two distinct moments that both trigger FEC obligations:

1. **The $5,000 trigger.** Once aggregate contributions OR aggregate expenditures cross $5,000, the candidate has **15 days** to file FEC Form 2 (Statement of Candidacy) AND the principal campaign committee must file FEC Form 1 (Statement of Organization) within **10 days** of being designated.
2. **Pre-trigger period.** Before the $5,000 trigger you can announce candidacy, build infrastructure, accept volunteers, etc. You CANNOT accept contributions or make campaign expenditures without triggering #1.

Plan: do NOT accept contributions, do NOT process Stripe charges, and do NOT make campaign expenditures (paid staff, paid ads, paid printing) until Form 1 and Form 2 are filed and the committee bank account is open.

---

## Step 1 — Engage FEC compliance counsel (BEFORE anything else)

- [ ] Identify and retain FEC compliance counsel. Reasonable candidates for a CA-32 / SFV congressional run:
  - Sandler Reiff Lamb Rosenstein & Birkenstock (DC, deep FEC bench)
  - Perkins Coie political law group (DC, deep FEC bench, expensive)
  - Holtzman Vogel (alternate ideological lane, also DC)
  - Bell McAndrews & Hiltachk (Sacramento, CA-side political law — strong if D campaign)
  - Olson Remcho (Sacramento/Oakland, political law)
- [ ] Counsel engagement letter signed. Initial scope:
  1. Review all website legal disclosures BEFORE the donate page goes live
  2. Walk through committee structure and bank choice
  3. Draft Form 1 / Form 2
  4. Set up reporting calendar (quarterly + pre-primary + pre-general + post-general)

## Step 2 — Treasurer

- [ ] Identify Treasurer (cannot be candidate). Treasurer is personally liable for FEC compliance.
- [ ] Treasurer signs engagement / acceptance.
- [ ] Treasurer's full legal name + address + SSN ready for Form 1.

## Step 3 — Committee structure

- [ ] Committee legal name: "Zhirayr Gumruyan for Congress" (matches the disclaimer string already used on the website).
- [ ] Confirm committee is the **principal campaign committee** (Type P on Form 1).
- [ ] Decide on multi-candidate or single-candidate (single, for now).
- [ ] Choose bank for committee account. Standard practice: a single-purpose bank account, NOT mingled with personal or business funds. Suggested banks for campaign committees: First Republic (if still serving political), Pacific Western, or a community bank. AVOID any bank that has refused political accounts.
- [ ] Open bank account with committee name. Get the EIN first.

## Step 4 — Federal EIN

- [ ] Apply for EIN at IRS.gov (Form SS-4) under "Political organization" designation. Free.
- [ ] EIN obtained: ________________

## Step 5 — FEC Form 1 (Statement of Organization)

- [ ] Counsel-reviewed Form 1 draft.
- [ ] File via FECfile (FEC's free e-filing software) OR via the FEC online portal.
- [ ] Confirm filing receipt; record FEC Committee ID (format C00XXXXXX).
- [ ] **Update website everywhere "FEC ID# [Pending]" appears → actual committee ID.** See line-level sweep:
  - `donate.html`
  - `endorsements.html`
  - `events.html`
  - `index.html`
  - `meet-zhirayr.html`
  - `news.html`
  - `news/*.html` (all four posts)
  - `volunteer.html`
  - `armenian-community.html`
  - `terms.html`
  - `privacy.html`
  - `portfolio.html`
  - `issues.html`

## Step 6 — FEC Form 2 (Statement of Candidacy)

- [ ] Counsel-reviewed Form 2 draft.
- [ ] Submit. Confirm acknowledgment.
- [ ] File within 15 days of crossing $5,000 trigger.

## Step 7 — California state filings (if applicable)

Federal candidate, but residence in CA. The major state-level filing that still applies:
- [ ] Check with California Secretary of State whether any state-level candidate intention statement is required for federal candidates. Likely no, but counsel confirms.
- [ ] Confirm no FPPC obligations (FPPC governs state-office candidates; federal is FEC).

## Step 8 — Bank account + Stripe donation processing

- [ ] Bank account open (after EIN).
- [ ] Set up a compliant donation platform. Options:
  - **WinRed** (Republican-aligned, easy, used by hundreds of federal campaigns)
  - **ActBlue** (Democrat-aligned, same)
  - **Anedot** (party-neutral, growing)
  - Direct Stripe integration with FEC-compliance plugin
- [ ] Donation platform configured with:
  - Per-election limits ($3,500 individual, current cycle)
  - Required FEC donor disclosure fields (full legal name, address, occupation, employer)
  - Foreign-national prohibition checkbox
  - Federal contractor prohibition checkbox (52 U.S.C. § 30119)
  - U.S. citizen / lawful permanent resident certification
  - Recurring-donation aggregate tracking against the per-election cap
- [ ] Donation URL replaces `https://donate.stripe.com/placeholder` in `donate.html`.
- [ ] Donate button `donate-disabled` class removed; `onclick="return false;"` removed.

## Step 9 — Compliance counsel sign-off on the public site

Counsel reviews ALL legal copy before the donate button goes live:
- [ ] `donate.html` — limits, prohibitions, required donor fields, FEC disclaimer
- [ ] `terms.html` — campaign contributions section
- [ ] `privacy.html` — FEC disclosure section
- [ ] Every page footer disclaimer string

## Step 10 — Ongoing reporting cadence (recurring, post-filing)

- Quarterly reports: April 15, July 15, October 15, January 31 (year-end)
- Pre-primary report (12 days before California primary 2028 — adjust when CA schedule sets)
- Pre-general report (12 days before Nov 2028 general)
- Post-general report (30 days after Nov 2028 general)
- 48-hour reports for last-minute contributions of $1,000+ in the final 20 days
- Year-end report

## Anti-checklist — things NOT to do until Step 9 is complete

- DO NOT accept any contribution
- DO NOT enable the Stripe donate button
- DO NOT pay campaign staff, ads, printing, or contractors (these are expenditures, also $5k-triggered)
- DO NOT cash any check made out to the campaign
- DO NOT accept corporate or labor union contributions (federal candidates: PROHIBITED)
- DO NOT accept foreign national contributions (federal: PROHIBITED)
- DO NOT accept federal contractor contributions (federal: PROHIBITED, 52 U.S.C. § 30119)

## Open questions for counsel (first meeting)

1. Should the campaign be a single-candidate principal committee, or are we considering joint fundraising committees with other candidates?
2. Party affiliation choice — does this affect any FEC procedural decisions (no, but worth confirming).
3. California primary date for 2028 — and corresponding pre-primary report deadline.
4. Treatment of in-kind contributions (e.g., a volunteer's $400 worth of printing).
5. Use of the candidate's own funds — what disclosure / treatment applies?

---

**Audit trail:** every time this checklist is updated, append a dated line at the end:

- 2026-06-08 — File created; donate.html locked; FEC counsel not yet engaged.

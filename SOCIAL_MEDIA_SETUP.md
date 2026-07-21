# Vancity Adventure — Social Media Connections Setup
**Prepared for: Daryl**
**Date: July 14, 2026**
**From: Brenden (NxtCatalyst)**

---

## Overview

The website is built and the social links are already wired in. What we need now is for you to confirm the handles are correct and provide the API credentials below so the site can actually pull live data from each platform (latest videos, follower counts, posts, etc.) rather than just linking out.

Work through this list and get me the credentials for each section. Anything you're not sure about, just ask.

---

## 1. YouTube - HIGHEST PRIORITY

**What the site does with this:**
The homepage automatically displays your latest uploaded video (auto-refreshed via API). The channel ID is already set — we just need the API key.

**Current handle on site:** `@VancityAdventure`
**Channel ID already configured:** `UCrurXjz7Uet6LO9V9Z5kR2w`

**Plain-English version:**
The website needs permission to ask YouTube, "What is the newest public video on this channel?" The API key is that permission slip.

This key does **not** give the website permission to upload, edit, delete, or manage YouTube videos. It only lets the website read public YouTube data so the latest video can appear automatically on the homepage.

**What we need from Daryl:**

| Item | Where to Get It | Notes |
|------|----------------|-------|
| YouTube Data API v3 Key | Google Cloud Console | This is the main thing needed for Step 1 |
| Confirm channel handle | youtube.com → your channel | Is `@VancityAdventure` the correct handle? |
| YouTube Membership enabled? | YouTube Studio → Monetization | Site links to `/join` — confirm this is active |

### Step 1: How Daryl Gets the YouTube API Key

Use the Google account connected to Vancity Adventure if possible. The key does not have to come from YouTube Studio; it comes from Google Cloud, which is where Google lets websites create API keys.

1. Open this page: `https://console.cloud.google.com/`
2. Sign in with the Google account used for Vancity Adventure.
3. At the top of the page, click the project dropdown. It may say `Select a project`.
4. Click `New Project`.
5. Project name: `Vancity Adventure Website`.
6. Click `Create`.
7. Wait for Google to create the project, then make sure `Vancity Adventure Website` is selected at the top.
8. In the search bar at the top of Google Cloud, search for `YouTube Data API v3`.
9. Open `YouTube Data API v3`.
10. Click `Enable`.
11. After it is enabled, go to `APIs & Services` > `Credentials`.
12. Click `Create credentials`.
13. Choose `API key`.
14. Google will show a new key. It usually starts with `AIza`.
15. Click `Copy`.
16. Click `Edit API key` or `Restrict key`.
17. Under `API restrictions`, choose `Restrict key`.
18. Select only `YouTube Data API v3`.
19. Click `Save`.
20. Send Brenden the copied API key securely.

**Important:** For `Application restrictions`, leave it as `None` for now unless Brenden specifically asks for website or server restrictions. The key will be stored privately on the website server, not exposed on the public page.

**What to send Brenden:**

| Field | Value |
|------|-------|
| YouTube API key | Paste the copied key here |
| Google account used | The email address used to create it |
| Project name | Should be `Vancity Adventure Website` |

**If Google asks about billing:**
The YouTube Data API has a free daily quota that is enough for this website feature. If Google prompts for billing during setup, pause and tell Brenden before adding any payment method.

**Official Google reference links:**
- YouTube Data API authorization credentials: `https://developers.google.com/youtube/registering_an_application`
- Google Cloud API key management: `https://cloud.google.com/docs/authentication/api-keys`

---

## 2. Instagram

**What the site does with this:**
Footer + Community page link out to Instagram. Future: we can pull your latest posts directly into the site (requires Instagram Basic Display API).

**Current handle on site:** `@vancityadventure`

**What we need from Daryl:**

| Item | Where to Get It | Notes |
|------|----------------|-------|
| Confirm Instagram handle | instagram.com | Is `@vancityadventure` the exact handle? |
| Is it a Creator or Business account? | Instagram Settings → Account type | Must be Business or Creator for API access |
| Facebook Page it's connected to | Instagram → Linked Accounts | Instagram API requires a linked Facebook Page |

**For live post feed (Phase 2):**
- Meta Developer account at developers.facebook.com
- Instagram Basic Display API App ID + Secret
- Long-lived access token (we generate this once, rotates automatically)

---

## 3. Facebook

**What the site does with this:**
Footer links out to Facebook page. Future: can embed page feed or events.

**Current handle on site:** `@vancityadventure`
**Current URL on site:** `facebook.com/vancityadventure`

**What we need from Daryl:**

| Item | Where to Get It | Notes |
|------|----------------|-------|
| Confirm Facebook Page URL | facebook.com | Is the page URL `/vancityadventure`? |
| Page Admin access | Facebook Business Manager | Brenden needs admin to connect API if we go that route |
| Facebook Page ID | Page → About → scroll to bottom | 15-digit number |

---

## 4. TikTok

**What the site does with this:**
Footer links out. Future: can embed latest TikToks or show view counts.

**Current handle on site:** `@vancityadventure`

**What we need from Daryl:**

| Item | Where to Get It | Notes |
|------|----------------|-------|
| Confirm TikTok handle | tiktok.com | Is `@vancityadventure` correct? |
| Is it a TikTok Business account? | TikTok → Settings → Manage Account | Required for API access |

**For live feed (Phase 2):**
- TikTok Developer account at developers.tiktok.com
- App Client Key + Client Secret
- Content Posting API access (if you want the site to show your TikToks)

---

## 5. Pinterest

**What the site does with this:**
Footer links out to Pinterest. Future: can display pinboards (gear guides, trail maps, etc.)

**Current handle on site:** `@vancityadventure`

**What we need from Daryl:**

| Item | Where to Get It | Notes |
|------|----------------|-------|
| Confirm Pinterest handle/URL | pinterest.com | Is `@vancityadventure` the correct handle? |
| Account type | Pinterest → Settings | Business account needed for API |

---

## 6. Reddit

**What the site does with this:**
Footer links to `r/vancityadventure`. This is a subreddit, not a user account.

**What we need from Daryl:**

| Item | Where to Get It | Notes |
|------|----------------|-------|
| Does r/vancityadventure exist? | reddit.com/r/vancityadventure | If not created yet, we need to make it |
| Are you the moderator? | Reddit account | You need mod access to customize it |
| Reddit username | — | So we can link your profile too if needed |

---

## 7. Patreon

**What the site does with this:**
Community page and footer both link to `patreon.com/vancityadventure`.

**What we need from Daryl:**

| Item | Where to Get It | Notes |
|------|----------------|-------|
| Confirm Patreon page URL | patreon.com | Is `/vancityadventure` the correct URL? |
| Is the page published/public? | Patreon Creator Dashboard | Needs to be live for links to work |
| Patron count (optional) | Patreon Dashboard | We can show this stat on the site |

---

## 8. X / Twitter (Currently on site as `@vancityadventur`)

**Note:** There is a Twitter card configured in the site's metadata with the handle `@vancityadventur` (note: seems truncated — max 15 chars). Twitter cards help posts look good when the site URL is shared on X.

**What we need from Daryl:**

| Item | Where to Get It | Notes |
|------|----------------|-------|
| Confirm X handle | x.com | Is it `@vancityadventur` or `@vancityadventure`? Current one may be truncated |
| Is X/Twitter active? | — | If not, we can remove the card |

---

## 9. Supabase (Website Database — Internal)

This powers the contact form, newsletter signups, and future features like blog, adventures map, and community posts. This is NOT a social media account — it's the backend database.

**What we need:**
- Brenden to set up the Supabase project (already started, just needs to be provisioned)
- No action needed from Daryl on this one

---

## 10. Resend (Email — Internal)

Powers the contact form and newsletter system. Email address configured: `hello@vancityadventure.ca`

**What we need:**
- DNS records added to wherever vancityadventure.ca is registered (GoDaddy, Namecheap, etc.)
- Daryl: who manages the domain registrar for vancityadventure.ca? Brenden will need DNS access or the registrar login.

---

## Summary Checklist for Daryl

| Platform | Confirm Handle | API Key Needed | Priority |
|----------|---------------|----------------|----------|
| YouTube | @VancityAdventure | YES — get API key from Google Cloud | HIGH |
| Instagram | @vancityadventure | Optional (Phase 2) | MEDIUM |
| Facebook | /vancityadventure | Optional (Phase 2) | MEDIUM |
| TikTok | @vancityadventure | Optional (Phase 2) | MEDIUM |
| Pinterest | @vancityadventure | Optional (Phase 2) | LOW |
| Reddit | r/vancityadventure | No (just confirm it exists) | LOW |
| Patreon | /vancityadventure | No (just confirm URL is live) | HIGH |
| X / Twitter | @vancityadventur? | No (just confirm handle) | LOW |
| Domain DNS | vancityadventure.ca | Need registrar access (for email) | HIGH |

---

## How to Send Credentials Securely

**Do NOT send API keys over text or email in plain text.**

Options:
1. Share via a password manager (1Password, Bitwarden) — preferred
2. Use a one-time secret link (onetimesecret.com)
3. Call Brenden and read them over the phone

---

*Document prepared by NxtCatalyst — questions? Contact Brenden.*

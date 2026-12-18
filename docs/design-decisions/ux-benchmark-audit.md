# UX Benchmark Audit (Mobbin research)

Date: 18 December 2026. Scope: every AstroSaathi screen, component, form and piece of copy, compared with how the most-used and best-loved apps solve the same problem. Evidence comes from Mobbin (iOS) screens and flows, plus fresh 390 px captures of the app in dark mode with synthetic data.

Design proposals for these findings are on the AstroSaathi Native Redesign canvas, page "8 · UX upgrades" (U1 to U13). The app changes wait for design review: "Fix now" below means UI-only work ready to build once the designs are approved.

## Reference set

| Pattern area | Apps studied on Mobbin |
| --- | --- |
| Astrology home, horoscope, chart | [Co-Star](https://mobbin.com/screens/4573e250-44d9-483e-a487-4e4904812528), [Moonly](https://mobbin.com/screens/0602d908-31a9-47b3-a045-0c8420f6ccbb), [Stardust](https://mobbin.com/screens/a7044394-53a4-4d94-b654-a320602565b0), [Tinder Astrology](https://mobbin.com/screens/cce1e97e-da86-4a13-836a-3014f279cd62), [Snapchat astrology](https://mobbin.com/screens/bf96244a-4c3e-48af-b954-944b3390a573), [Moonly Vedic chart](https://mobbin.com/screens/c0100bce-60d2-4dde-8d51-14cb6ee5fce2) |
| Birth-data onboarding | [Co-Star onboarding](https://mobbin.com/flows/ca4b6afb-f05a-462f-b9a7-ab026b438d39), [Moonly onboarding](https://mobbin.com/flows/992bc16a-8d0b-4961-8078-98e2e807a32a), [Snapchat astrological profile](https://mobbin.com/flows/d9283448-e4b5-420f-aad7-cf05528f3644) |
| Sign-in | [Calm](https://mobbin.com/screens/6c44f8a4-eb9e-409e-90d6-39c725eae85a), [5 Minute Journal](https://mobbin.com/screens/cddb9a18-1eaa-480b-9f4f-28de71e2bc35), [Waking Up](https://mobbin.com/screens/4c1a16d1-5cc5-4213-a312-ef48d4c7d798) |
| AI chat | [ChatGPT](https://mobbin.com/screens/10f190d9-afcf-456a-b86b-ceadedcc14ab), [Gemini](https://mobbin.com/screens/0ad6d88c-71be-4e67-a25b-d34e57ff863d), [DoorDash assistant](https://mobbin.com/screens/50355271-1076-45df-a1f9-deec4b86072e), [Gemini history](https://mobbin.com/screens/a3acb66b-0f14-4ed1-8776-380c24b818e9), [Cleo history](https://mobbin.com/screens/ce84694f-3ea3-45f9-8b1e-5d073409f8e6) |
| Today / daily home | [Bevel](https://mobbin.com/screens/6e78e50d-b652-4587-8cf3-014fb98083b1), [Finch](https://mobbin.com/screens/bd1cd15e-dffe-49dd-9680-5afac57f806a), [Noom](https://mobbin.com/screens/8a44fa6e-f46b-4d33-b035-a7d7eab6fc4e) |
| Journals and dated lists | [Journal](https://mobbin.com/screens/e4b988eb-ae28-4037-93c4-3c682b8fe746), [Wealthfront activity](https://mobbin.com/screens/9bfbb8e0-6a24-44d8-9b26-7bca9a16c7ce), [Lightyear events](https://mobbin.com/screens/0a47d994-69b2-4abe-b9d5-b7a1fb06db56) |
| People and compatibility | [Co-Star friends](https://mobbin.com/screens/05861a1b-ef3a-4bbc-8628-8767db2dab45), [Co-Star crush report](https://mobbin.com/screens/00546517-ec72-4cc0-a2a4-2fdc7fa46359), [Moonly compatibility](https://mobbin.com/screens/3789b969-4fd4-460f-a224-0dd5bd621368) |
| Settings and profile | [ChatGPT settings](https://mobbin.com/screens/cb1e2e78-a7f7-4e76-a1e2-67d509361235), [Luma](https://mobbin.com/screens/16c6d87f-6b55-40a5-aa6d-4cdc2a70922f), [Cal AI](https://mobbin.com/screens/a038952d-b542-490f-87d1-a903cc801e14) |

## What the best apps consistently do

1. **Say who it's for, in their words.** Gemini and DoorDash open with "Hi Alex, how can I help?". Tinder Astrology explains Sun, Moon and Rising in plain language ("your core personality", "your emotional side", "how others see you").
2. **One clear path for new users.** Calm, 5 Minute Journal and Co-Star separate "Create an account" from "I already have an account". A new user never lands on "Welcome back".
3. **Checkmarks for agreements, switches for settings.** Consent and terms use checkmarks; switches are kept for preferences you change later.
4. **Lists stay light.** ChatGPT, Gemini and Cleo show history as plain rows: regular-weight title, time on the right, one grouped surface. Co-Star's friend rows carry one glanceable line (Sun · Moon · Rising), not a strip of buttons.
5. **Untitled content borrows its first line.** Journals and notes apps show the opening words of an entry rather than a generic "Untitled".
6. **Empty states explain and offer a next step.** Bevel's "Data still catching up" says why and what happens next, instead of a bare "No data".
7. **Data is always shown as people-facing labels**, never raw keys.
8. **Days are browsable.** Co-Star, Moonly, Finch and Noom put a week strip on the daily screen, so yesterday and tomorrow are one tap away.
9. **The chart sits under its birth data, with an edit pencil.** Moonly and Co-Star show "Your birth date · time · place ✎" above the chart, with an "Ask what each house means" action.

## Screen-by-screen findings

Legend:
- **Fix now:** UI-only change, implemented in this pass.
- **Proposal:** needs data, backend or a decision.

### Welcome, language, sign-in
- **Fix now:** "Begin with my chart" leads new users to a sign-in screen titled "Welcome back". New users now land on "Create your account"; the welcome screen's "Sign in" link opens sign-in.
- **Fix now:** the footer reads "Your details stay private…" with a lone "Privacy" link on its own line. It becomes the standard "By continuing you agree to the Terms and Privacy Policy", with both links.
- **Fix now:** the language screen's button says "Continue" whatever is picked. It now confirms the choice ("Continue in English", "हिन्दी में आगे बढ़ें", "मराठीत पुढे चला"), as in the design and Duolingo-style pickers.
- **Proposal:** a sign-in options screen (Google, Email, and Apple once approved), with email as its own step, as in Calm and the original canvas.

### Consent
- **Fix now:** the three legal agreements use on/off switches. They become round checkmarks; the optional memory choice stays a switch.
- **Fix now:** "Off by default" appeared twice, and the progress was stated twice ("0 of 3 required choices complete" and "Complete the three required choices…"). Each now appears once.
- **Fix now:** the section labels now use the shared uppercase group-label style.

### Birth details
- **Fix now:** both steps were titled "Your birth details". The first step, which asks for name and gender, is now titled "About you".
- **Fix now:** "Prefer not to say" floated as loose text under the Male/Female control. It is now the third segment of that control.
- **Fix now:** "Timezone: Asia/Kolkata" showed a raw zone id. It now reads "India Standard Time".

### Today
- **Fix now:** on phones, a separate refresh button sat under the avatar. It is removed there, since pull-to-refresh already does this; it stays on larger screens.
- **Fix now:** the Horoscope and Panchang detail pages showed a bare "No reading yet." They now show an explanation and a "Try again" action.
- **Proposal:** a week strip to read yesterday's and tomorrow's signal. The daily-horoscope endpoint would need to accept a date.

### Cosmos
- **Fix now:** the big-three rows gain a plain-language line: Ascendant "How you meet the world", Moon "Your mind and feelings", Sun "Your core self".
- **Fix now:** the jargon "Choose a house in the chart or from the accessible list to review its exact chart facts" becomes "Tap a house to see its sign, lord and planets."
- **Fix now:** Predictions showed a bare "No dasha data available." line. It now uses the same empty card as the other tabs.
- **Proposal:** a birth-data line with an edit pencil above the Kundli, a "What does each house mean for me?" Ask action, and a shareable chart image (backlog item 8).

### Ask
- **Fix now:** the empty state now greets by name ("Namaste, Aarohi").
- **Fix now:** conversation history rows were each a separate card with bold titles. They now form one light grouped list per section, as in ChatGPT and Gemini.
- **Proposal:** a context-aware first suggestion ("The Moon is in Rohini today…"), a short last-message preview under each chat, and regenerate (needs approval).

### Journey
- **Fix now:** untitled reflections showed "Reflection". They now show the opening words of the entry.
- **Fix now:** journal rows each carried an Ask icon plus a ⋯ menu. "Ask about this" moves into the ⋯ menu, leaving one clean row.
- **Fix now:** Guidance showed raw topic keys such as "career". They are now translated labels ("Career", "करियर", "करिअर").
- **Fix now:** "The current timing lens will appear when your chart is available" is jargon. It now reads "Your current period will show here once your chart is ready."

### People
- **Fix now:** the saved-people list was the only grouped list with an outline. The outline is removed to match every other list.
- **Proposal:** Co-Star-style Sun · Moon · Rising line under each person, which needs each person's signs on the list query. Move Chart / Ask / Compare into the person page only.
- **Not changed:** the compatibility page carries five separate "does not predict" notes. They are required methodology disclosures covered by the legal contract tests, so they stay as they are.

### Profile sheet and Settings
- **Fix now:** the avatar's profile sheet used loose pill buttons. It now uses the same grouped rows, icons and chevrons as Settings.
- **Proposal:** a "Help & feedback" group (Contact support, Rate AstroSaathi, Share the app) like Luma and Cal AI. It needs a support email or URL.

## Not in scope

These areas were out of bounds for this pass, per CLAUDE.md:
- astrology calculations;
- `supabase/functions/`;
- auth logic;
- the database schema;
- the chat streaming code.

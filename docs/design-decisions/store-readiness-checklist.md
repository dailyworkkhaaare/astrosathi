# Store Readiness Checklist

The iOS and Android apps are Capacitor shells around the web app (see
`docs/native-build.md`). This checklist separates what the automated tests
enforce today from what must be checked on a real phone or simulator.

## Automated Now

- Mobile wrapper viewport gate:
  - 360 x 780, English, light, Today
  - 390 x 844, Hindi, dark, Ask
  - 430 x 932, Marathi, light, People
- No horizontal page overflow on the checked phone classes.
- Bottom world navigation remains visible and viewport-width on mobile.
- Reduced-motion mode is used during the screenshot gate.
- Offline mode shows a compact native-style network banner without replacing
  the current screen.
- Manifest install metadata is present:
  - `display: standalone`
  - `orientation: portrait`
  - matching background/theme colors
  - maskable 192 and 512 icons
- Launch metadata is present:
  - `viewport-fit=cover`
  - `apple-mobile-web-app-capable=yes`
  - Apple touch icon
- App icon dimensions are checked:
  - `apple-touch-icon.png`: 180 x 180
  - `pwa-192x192.png`: 192 x 192
  - `pwa-512x512.png`: 512 x 512

Run:

```bash
npx playwright test tests/e2e/store-readiness.spec.ts --project=mobile-chrome
```

## On a Real Device

Check each item on one iPhone and one Android phone (a simulator is fine for
most; sign-in, haptics and resume need real hardware). Tick it only after it
behaves as described in light and dark themes.

### Before you start

- [ ] Supabase → Authentication → URL Configuration → Redirect URLs lists
      `astrosaathi://auth/callback` and `astrosaathi://reset-password`.
- [ ] `npm run native:sync` ran after the latest code change.
- [ ] The app opens from `npx cap open ios` / `npx cap open android`.

### Launch and icon

- [ ] Home screen icon: gold mark on navy, name "AstroSaathi" not cut off.
- [ ] Android: the mark stays whole in the launcher's icon shape.
- [ ] Launch screen is navy with the mark about a quarter of the width; never
      white, including Android 12 and newer.
- [ ] The splash hides as soon as the first screen is ready (no long hold).

### Sign-in

- [ ] Email and password sign-in and sign-up work.
- [ ] Continue with Google opens in the phone's browser and returns to the
      app signed in.
- [ ] The sign-up confirmation email opens the app and finishes sign-in.
- [ ] Forgot password: request and open the email on the same phone; the
      app opens on Set a new password.
- [ ] Sign out returns to the sign-in screen.

### System bars and safe areas

- [ ] Status bar text is readable on Today, Ask, onboarding and Settings, in
      light and dark; switching theme in Settings updates it.
- [ ] Android navigation bar matches the theme and its buttons stay visible.
- [ ] Nothing sits under the notch, Dynamic Island or home indicator; the
      bottom tabs and Ask button clear the gesture bar.

### Keyboard

- [ ] The keyboard never covers the focused field or its Continue button on:
      sign-in, birth details, Ask composer, add person, add milestone,
      reflection editor and Settings forms.
- [ ] Return/Next moves between fields; Done closes the keyboard.

### Navigation and gestures

- [ ] Android back button closes an open sheet first, then goes back a
      screen. On the first screen it currently does nothing (it does not
      leave the app); decide whether it should.
- [ ] iOS: on-screen back buttons work on detail screens (edge swipe-back is
      not enabled in the app).
- [ ] Haptics on tab taps and switches; none after turning Haptic feedback
      off in Preferences.

### Deep links

- [ ] `astrosaathi://chat?seed=Hello` opens Ask with the text prefilled.
- [ ] `astrosaathi://nudges` opens Guidance.
- [ ] An unknown link (`astrosaathi://settings`) is ignored.

Open them on a simulator with
`xcrun simctl openurl booted "astrosaathi://nudges"` (iOS) or
`adb shell am start -a android.intent.action.VIEW -d "astrosaathi://nudges"`
(Android).

### Life of the app

- [ ] Resume after 10 minutes or more in the background refreshes Today.
- [ ] Airplane mode shows the offline banner without losing the screen;
      turning it off recovers without a restart.
- [ ] Guidance settings → Allow alerts shows the system permission prompt.
      Delivering notifications is not set up yet (needs Firebase and an Apple
      push key).
- [ ] Share a reply from Ask: iPhone shows the share sheet; Android copies the
      text and says so.

### Languages and store screenshots

- [ ] Hindi and Marathi: no clipped text on Today, Cosmos, Ask and Settings.
- [ ] Screenshots for the store listings: iPhone SE and iPhone 15/16 class,
      Pixel compact and large, in English, Hindi and Marathi, light and dark.

## Not Covered Yet

Push delivery, Sign in with Apple, and the store listings themselves.

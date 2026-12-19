# Building the iOS and Android apps

AstroSaathi ships to the App Store and Play Store as a Capacitor shell around
the same React app that runs on the web. The web build on Vercel is not
affected by anything here.

## What you need

| For     | Needs                                                                                                                |
| ------- | -------------------------------------------------------------------------------------------------------------------- |
| Both    | Node 22 or newer, and the same `.env` you use for the web app (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`) |
| Android | Android Studio with the Android SDK and JDK 21                                                                       |
| iOS     | A Mac with Xcode 16 or newer                                                                                         |

Minimum versions: Android 7.0 (SDK 24) and iOS 15.

## Every time the app code changes

```sh
npm run native:sync
```

This builds the static app into `dist/client` (`npm run build:native`) and
copies it into both native projects (`cap sync`). The copied files are
git-ignored; only the native project sources are committed.

## Run on a phone or simulator

```sh
npx cap open android   # opens Android Studio; press Run
npx cap open ios       # opens Xcode; pick a device and press Run
```

For a real iPhone, choose your Apple developer team once in Xcode under
**App → Signing & Capabilities**.

## Good to know

- **App ID** `com.astrosaathi.app` lives in `capacitor.config.ts`. It can be
  renamed until the first store upload; after that it is permanent.
- **Folders:** `android/` and `ios/` are committed. Change native settings
  (permissions, icons, splash) there, then run `npm run native:sync`.
- **Single-page build:** the native app has no server. Every screen renders
  on the phone and talks to Supabase directly, the same as in the browser.

## Native plugins

Status bar, haptics, back button and deep links (App), keyboard, splash
screen, push notifications and the Android navigation bar are installed.
They load only inside the native app (`nativeReady()` in
`src/lib/native-device.ts`); the web keeps its own fallbacks.

Push notifications can ask for permission, but delivering them needs a
Firebase project (`google-services.json` for Android) and an Apple push key,
which are not set up yet.

## Sign-in inside the app

Inside the app, sign-in emails, password resets and Google sign-in return to
`astrosaathi://auth/callback` and `astrosaathi://reset-password` instead of
the website. Google opens in the phone's browser, because Google blocks
sign-in inside embedded web views. The web flow is unchanged.

**One-time setup in Supabase:** under Authentication → URL Configuration →
Redirect URLs, add:

```
astrosaathi://auth/callback
astrosaathi://reset-password
```

Until both are added, sign-in inside the app cannot finish.

A password-reset link works when it is requested and opened on the same
phone, because the sign-in code is tied to the app that asked for it.

## App icon and splash screen

The icon and splash images in `android/` and `ios/` are generated from the
source files in `assets/`:

| File                  | What it is                                                     |
| --------------------- | -------------------------------------------------------------- |
| `icon-only.png`       | The full icon, 1024 px (same as `public/icon-source-1024.png`) |
| `icon-foreground.png` | The gold mark alone, sized for Android's round icon masks      |
| `icon-background.png` | The navy glow behind it                                        |
| `splash.png`          | Launch screen, 2732 px (also used for `splash-dark.png`)       |

To change them, replace those files and run:

```sh
npx @capacitor/assets@4.0.0 generate --ios --android \
  --iconBackgroundColor '#151732' --iconBackgroundColorDark '#151732' \
  --splashBackgroundColor '#151732' --splashBackgroundColorDark '#151732'
```

The tool also reformats `android/app/src/main/AndroidManifest.xml`; discard
that change. On Android 12 and newer the system launch screen uses the brand
navy from `res/values/ic_launcher_background.xml`.

## Testing on a phone

Use the device checklist in
`docs/design-decisions/store-readiness-checklist.md` (section "On a Real
Device") before each store build.

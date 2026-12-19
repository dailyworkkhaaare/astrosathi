import type { CapacitorConfig } from "@capacitor/cli";

// Native shell for the iOS and Android apps. The web assets come from
// `npm run build:native` (a static single-page build in dist/client).
//
// appId is the store identity. It can be renamed freely until the first
// upload to the App Store or Play Store; after that it is permanent.
const config: CapacitorConfig = {
  appId: "com.astrosaathi.app",
  appName: "AstroSaathi",
  webDir: "dist/client",
};

export default config;

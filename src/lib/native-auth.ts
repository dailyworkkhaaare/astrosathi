import { supabase } from "@/integrations/supabase/client";

/**
 * Sign-in inside the iOS/Android app.
 *
 * The web flow is unchanged. Inside the native app, Supabase redirects to
 * astrosaathi://auth/callback or astrosaathi://reset-password instead of the
 * website, Google sign-in opens in the system browser (Google blocks sign-in
 * inside embedded web views), and the returning link's PKCE code is exchanged
 * here before the app routes to the matching screen.
 *
 * Both astrosaathi:// URLs must be listed under Authentication -> URL
 * Configuration -> Redirect URLs in the Supabase dashboard.
 */

const NATIVE_SCHEME = "astrosaathi";
type AuthPath = "/auth/callback" | "/reset-password";

export function isNativeApp(): boolean {
  const root = globalThis as typeof globalThis & {
    Capacitor?: { isNativePlatform?: () => boolean };
  };
  return root.Capacitor?.isNativePlatform?.() === true;
}

/** Where Supabase should send the user back to after an email or OAuth step. */
export function authRedirectUrl(path: AuthPath): string {
  if (isNativeApp()) return `${NATIVE_SCHEME}:/${path}`;
  return typeof window !== "undefined" ? `${window.location.origin}${path}` : path;
}

/** Opens the OAuth page in the system browser (in-app browser tab). */
export async function openNativeOAuth(url: string): Promise<void> {
  const { Browser } = await import("@capacitor/browser");
  await Browser.open({ url, presentationStyle: "popover" });
}

/**
 * Handles an astrosaathi:// sign-in or reset link. Returns the in-app path to
 * open, or null when the link is not an auth link (other deep links continue
 * through the normal deep-link router).
 */
export async function completeNativeAuthLink(rawUrl: string): Promise<AuthPath | null> {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }
  if (url.protocol !== `${NATIVE_SCHEME}:`) return null;
  const path = `/${url.hostname}${url.pathname}`.replace(/\/$/, "");
  if (path !== "/auth/callback" && path !== "/reset-password") return null;

  const code = url.searchParams.get("code");
  if (code) {
    try {
      await supabase.auth.exchangeCodeForSession(code);
    } catch {
      // The destination screen reports a missing session in its own words.
    }
  }
  try {
    const { Browser } = await import("@capacitor/browser");
    await Browser.close();
  } catch {
    // Already closed, or the platform closes it on its own.
  }
  return path;
}

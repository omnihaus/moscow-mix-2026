// The only people who can sign in to /admin. Each one must also have an
// account in Firebase Authentication (project moscowmix-web) with the same
// email. The Firestore and Storage security rules hold the same list, so
// keep firestore.rules and storage.rules in step when this changes.
export const ADMIN_EMAILS = ['ash@omnihaus.co', 'cheryl@omnihaus.co'];

export const isAdminEmail = (email: string | null | undefined): boolean =>
  Boolean(email) && ADMIN_EMAILS.includes(String(email).trim().toLowerCase());

// Public Firebase web API key (the same one shipped to every browser in firebase.ts).
export const FIREBASE_WEB_API_KEY = 'AIzaSyAzy5WSDJ8gc_WKPHb0GwrxLeIbslbem-U';

// Confirms a Firebase ID token with Google and returns the signed-in email,
// or null if the token is invalid, expired, or not an admin.
export async function verifyAdminIdToken(idToken: string): Promise<string | null> {
  if (!idToken) return null;
  try {
    const response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${FIREBASE_WEB_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
        cache: 'no-store',
      },
    );
    if (!response.ok) return null;
    const data = (await response.json()) as { users?: Array<{ email?: string; disabled?: boolean }> };
    const user = data.users?.[0];
    if (!user || user.disabled || !isAdminEmail(user.email)) return null;
    return String(user.email).toLowerCase();
  } catch (error) {
    console.error('Unable to verify Admin sign-in.', error);
    return null;
  }
}

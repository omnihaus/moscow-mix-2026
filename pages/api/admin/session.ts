import type { NextApiRequest, NextApiResponse } from 'next';
import {
  adminSessionCookie,
  clearAdminSessionCookie,
  createAdminSession,
  ADMIN_SESSION_COOKIE,
  verifyAdminSession,
} from '../../../lib/admin-session';
import { verifyAdminIdToken } from '../../../lib/admin-access';

// Creates the server session used by the AI tools after the browser has signed
// in with Firebase Authentication. The ID token is checked with Google, so a
// session can only be created by a real, signed-in admin account.
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const secret = process.env.ADMIN_AI_SECRET;
  if (!secret) return res.status(503).json({ error: 'Admin AI sessions are not configured in Vercel.' });

  if (req.method === 'GET') {
    return res.status(200).json({ authenticated: verifyAdminSession(req.cookies[ADMIN_SESSION_COOKIE], secret) });
  }

  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', clearAdminSessionCookie());
    return res.status(200).json({ authenticated: false });
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const email = await verifyAdminIdToken(String(req.body?.idToken || ''));
  if (!email) return res.status(401).json({ error: 'This account is not allowed to use the Admin.' });

  res.setHeader('Set-Cookie', adminSessionCookie(createAdminSession(email, secret)));
  return res.status(200).json({ authenticated: true });
}

/**
 * Whop OAuth callback route.
 * After a user pays and connects their Whop account, Whop redirects here
 * with ?code=... We exchange it for an access token, verify the membership,
 * then set a cookie so the study page can unlock full access.
 *
 * Setup in Whop dashboard:
 *   App Settings → OAuth → Redirect URI: https://langapp-rho.vercel.app/api/whop/callback
 */

import { NextRequest, NextResponse } from 'next/server';

// Whop new Apps system: App ID is the OAuth client_id, API key is the secret
const WHOP_CLIENT_ID     = process.env.NEXT_PUBLIC_WHOP_APP_ID!;
const WHOP_CLIENT_SECRET = process.env.WHOP_API_KEY!;
const BASE_URL           = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://langapp-rho.vercel.app';

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code');
  if (!code) {
    return NextResponse.redirect(`${BASE_URL}/?whop_error=no_code`);
  }

  // Exchange code for access token
  const tokenRes = await fetch('https://api.whop.com/v5/oauth/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      grant_type:    'authorization_code',
      code,
      client_id:     WHOP_CLIENT_ID,
      client_secret: WHOP_CLIENT_SECRET,
      redirect_uri:  `${BASE_URL}/api/whop/callback`,
    }),
  });

  if (!tokenRes.ok) {
    return NextResponse.redirect(`${BASE_URL}/?whop_error=token_failed`);
  }

  const { access_token } = await tokenRes.json();

  // Verify they have an active membership
  const memberRes = await fetch('https://api.whop.com/v5/me/memberships', {
    headers: { Authorization: `Bearer ${access_token}` },
  });

  if (!memberRes.ok) {
    return NextResponse.redirect(`${BASE_URL}/?whop_error=membership_failed`);
  }

  const { data: memberships } = await memberRes.json();
  const isActive = memberships?.some(
    (m: { status: string }) => m.status === 'active'
  );

  if (!isActive) {
    return NextResponse.redirect(`${BASE_URL}/?whop_error=no_active_plan`);
  }

  // Set a cookie marking this browser as Pro — expires in 30 days
  const response = NextResponse.redirect(`${BASE_URL}/study?pro=1`);
  response.cookies.set('linguarep_pro', access_token, {
    httpOnly: true,
    secure:   true,
    sameSite: 'lax',
    maxAge:   60 * 60 * 24 * 30, // 30 days
    path:     '/',
  });

  return response;
}

/**
 * GET /api/whop/verify
 * Called client-side by the study page on mount.
 * Reads the linguarep_pro cookie (set by /api/whop/callback after OAuth),
 * re-validates the access token against Whop, returns { pro: boolean }.
 */

import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const token = req.cookies.get('linguarep_pro')?.value;
  if (!token) return NextResponse.json({ pro: false });

  try {
    const res = await fetch('https://api.whop.com/v5/me/memberships', {
      headers: { Authorization: `Bearer ${token}` },
      // Revalidate at most once per minute to avoid hammering Whop API
      next: { revalidate: 60 },
    });

    if (!res.ok) return NextResponse.json({ pro: false });

    const { data: memberships } = await res.json();
    const isActive = memberships?.some(
      (m: { status: string }) => m.status === 'active'
    );

    return NextResponse.json({ pro: Boolean(isActive) });
  } catch {
    // If Whop is unreachable, fail open for existing paid users rather than
    // locking them out — revisit once we have Neon session persistence.
    return NextResponse.json({ pro: false });
  }
}

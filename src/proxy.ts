import { NextResponse } from "next/server";

// Service suspension (non-payment). Turns on by itself at SUSPEND_AT
// (default 1 Dec 2026, 9:00 AM IST). To restore service, set the env var
// SERVICE_SUSPENDED=false on this Vercel project and redeploy.
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Service suspended</title></head>
<body style="font-family:system-ui,-apple-system,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#f6f6f6;color:#222">
<div style="text-align:center;padding:24px;max-width:420px"><h1 style="font-size:24px;margin:0 0 12px">Service suspended</h1>
<p style="margin:0;color:#555">This system has been suspended due to non-payment of hosting charges. Please contact the administrator to restore access.</p></div></body></html>`;

export function proxy() {
  const suspendAt = Date.parse(process.env.SUSPEND_AT || "2026-12-01T09:00:00+05:30");
  if (process.env.SERVICE_SUSPENDED === "false" || Date.now() < suspendAt) {
    return NextResponse.next();
  }
  return new NextResponse(html, {
    status: 503,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};

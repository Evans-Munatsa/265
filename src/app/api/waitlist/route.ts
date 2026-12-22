// Waitlist sign-ups.
// To receive sign-ups by email, set two environment variables (e.g. in Vercel → Settings → Environment Variables):
//   RESEND_API_KEY      : free API key from https://resend.com (verify your 265studios.co.za domain there)
//   WAITLIST_TO_EMAIL   : where sign-ups should be sent, e.g. evans.m@265studios.co.za
// Without them, the endpoint returns 501 and the page falls back to opening the visitor's email app.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let email = "";
  try {
    const body = await request.json();
    email = String(body?.email ?? "").trim().toLowerCase();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return Response.json({ error: "Please enter a valid email address" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.WAITLIST_TO_EMAIL;
  if (!apiKey || !to) {
    return Response.json({ error: "Email delivery not configured" }, { status: 501 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.WAITLIST_FROM_EMAIL || "265Studios <waitlist@265studios.co.za>",
      to: [to],
      reply_to: email,
      subject: `New waitlist sign-up: ${email}`,
      text: `${email} joined the 265Studios waitlist on ${new Date().toISOString()}.`,
    }),
  });

  if (!res.ok) {
    return Response.json({ error: "Couldn't save your sign-up right now. Please try again." }, { status: 502 });
  }
  return Response.json({ ok: true });
}

// Project enquiries from the contact form.
// To receive enquiries by email, set these environment variables (Vercel → Settings → Environment Variables):
//   RESEND_API_KEY    : free API key from https://resend.com (verify your 265studios.co.za domain there)
//   CONTACT_TO_EMAIL  : where enquiries are sent, e.g. evans.m@265studios.co.za
//   CONTACT_FROM_EMAIL: optional sender, e.g. "265Studios <hello@265studios.co.za>"
// Without them the endpoint returns 501 and the form opens the visitor's email app instead.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200).toLowerCase();
  const company = clean(body.company, 160);
  const type = clean(body.type, 80);
  const budget = clean(body.budget, 80);
  const message = clean(body.message, 5000);

  if (!name || !message || !EMAIL_RE.test(email)) {
    return Response.json({ error: "Please fill in your name, a valid email and a message." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return Response.json({ error: "Email delivery not configured" }, { status: 501 });
  }

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "-"}`,
    `Project type: ${type || "-"}`,
    `Budget: ${budget || "-"}`,
    "",
    message,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "265Studios <hello@265studios.co.za>",
      to: [to],
      reply_to: email,
      subject: `New enquiry: ${name}${company ? ` (${company})` : ""} - ${type || "project"}`,
      text,
    }),
  });

  if (!res.ok) {
    return Response.json({ error: "We couldn't send your message right now. Please email us directly." }, { status: 502 });
  }
  return Response.json({ ok: true });
}

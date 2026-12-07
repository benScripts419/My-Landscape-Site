const recipient = "debenezer019@gmail.com";
const services = new Set([
  "Landscaping",
  "Prunning Plants",
  "Irrigation & Drainage",
  "Garden Maintenance",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid form submission." }, { status: 400 });
  }

  if (!isRecord(payload)) {
    return Response.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const name = readText(payload.name);
  const phone = readText(payload.phone);
  const email = readText(payload.email);
  const service = readText(payload.service);
  const message = readText(payload.message);
  const website = readText(payload.website);
  const updates = payload.updates === true;

  if (website) {
    return Response.json({ error: "Invalid form submission." }, { status: 400 });
  }

  if (
    !name ||
    name.length > 120 ||
    !email ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone.length > 40 ||
    !services.has(service) ||
    !message ||
    message.length > 5000
  ) {
    return Response.json(
      { error: "Please check your form details and try again." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    return Response.json(
      { error: "The contact form is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Service: ${service}`,
    `Updates requested: ${updates ? "Yes" : "No"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  let resendResponse: Response;
  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: "New Get In Touch form submission",
        text,
      }),
    });
  } catch (error) {
    console.error("Could not reach Resend to deliver contact form submission.", error);
    return Response.json(
      { error: "Could not send your message right now. Please try again later." },
      { status: 502 },
    );
  }

  if (!resendResponse.ok) {
    console.error(
      "Resend rejected contact form submission with status",
      resendResponse.status,
    );
    return Response.json(
      { error: "Could not send your message right now. Please try again later." },
      { status: 502 },
    );
  }

  return Response.json({ success: true });
}

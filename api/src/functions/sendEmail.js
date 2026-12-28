const { EmailClient } = require("@azure/communication-email");
const { app } = require("@azure/functions");
const { escapeHtml, validatePayload } = require("../lib/validation");

const MAX_BODY_BYTES = 8 * 1024;
const RECAPTCHA_URL = "https://www.google.com/recaptcha/api/siteverify";

const reply = (status, message) => ({
  status,
  jsonBody: { message },
  headers: { "Cache-Control": "no-store" },
});

const verifyRecaptcha = async (secret, token, expectedHostname) => {
  const response = await fetch(RECAPTCHA_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) {
    return false;
  }

  const result = await response.json();
  if (!result.success) {
    return false;
  }

  // Reject tokens minted for another site when the expected hostname is configured.
  return !expectedHostname || result.hostname === expectedHostname;
};

app.http("sendEmail", {
  methods: ["POST"],
  authLevel: "anonymous",
  handler: async (request, context) => {
    const connectionString = process.env.COMM_SVC_PCS;
    const senderAddress = process.env.EMAIL_SENDER;
    const recipientAddress = process.env.EMAIL_RECEIVER;
    const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
    const expectedHostname = process.env.RECAPTCHA_HOSTNAME;

    if (!connectionString || !senderAddress || !recipientAddress || !recaptchaSecret) {
      context.error("Missing required environment variables.");
      return reply(500, "Service is not configured.");
    }

    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().startsWith("application/json")) {
      return reply(415, "Content-Type must be application/json.");
    }

    const declaredLength = Number(request.headers.get("content-length") || 0);
    if (declaredLength > MAX_BODY_BYTES) {
      return reply(413, "Request body too large.");
    }

    let rawBody;
    try {
      rawBody = await request.text();
    } catch {
      return reply(400, "Invalid request body.");
    }

    if (Buffer.byteLength(rawBody) > MAX_BODY_BYTES) {
      return reply(413, "Request body too large.");
    }

    let payload;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return reply(400, "Invalid JSON.");
    }

    const { value, error } = validatePayload(payload);
    if (error) {
      return reply(400, error);
    }

    try {
      const human = await verifyRecaptcha(recaptchaSecret, value.token, expectedHostname);
      if (!human) {
        return reply(403, "reCAPTCHA verification failed.");
      }
    } catch (err) {
      context.error("reCAPTCHA verification error:", err.message);
      return reply(502, "Could not verify reCAPTCHA.");
    }

    const safeEmail = escapeHtml(value.email);
    const safeContent = escapeHtml(value.content).replace(/\n/g, "<br>");

    const emailMessage = {
      senderAddress,
      replyTo: [{ address: value.email }],
      content: {
        subject: `[Athena] ${value.topic}`,
        plainText: `From: ${value.email}\n\n${value.content}`,
        html: `<html><body><h2>From: ${safeEmail}</h2><p>${safeContent}</p></body></html>`,
      },
      recipients: { to: [{ address: recipientAddress }] },
    };

    try {
      const client = new EmailClient(connectionString);
      const poller = await client.beginSend(emailMessage);
      const result = await poller.pollUntilDone();
      context.log(`Email sent, id: ${result.id}`);
      return reply(202, "Email sent successfully.");
    } catch (err) {
      context.error("Error sending email:", err.message);
      return reply(500, "Failed to send email.");
    }
  },
});

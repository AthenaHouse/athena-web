const LIMITS = { email: 100, topic: 100, content: 2000, token: 4096 };
const EMAIL_REGEX = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]+$/;

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Collapses any control characters (incl. CR/LF) so values are safe in mail headers such as the subject.
const toSingleLine = (value) =>
  String(value)
    .replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ")
    .trim();

const validatePayload = (payload) => {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { error: "Invalid request body." };
  }

  const { email, topic, content, token } = payload;

  for (const [name, value] of Object.entries({ email, topic, content, token })) {
    if (typeof value !== "string" || value.trim() === "") {
      return { error: `Missing or invalid field: ${name}.` };
    }
    if (value.length > LIMITS[name]) {
      return { error: `Field too long: ${name}.` };
    }
  }

  const cleanEmail = toSingleLine(email);
  if (!EMAIL_REGEX.test(cleanEmail)) {
    return { error: "Invalid e-mail address." };
  }

  return {
    value: {
      email: cleanEmail,
      topic: toSingleLine(topic),
      content: content.replace(/\r\n/g, "\n").trim(),
      token,
    },
  };
};

module.exports = { LIMITS, escapeHtml, toSingleLine, validatePayload };

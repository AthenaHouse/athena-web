const test = require("node:test");
const assert = require("node:assert");
const { escapeHtml, toSingleLine, validatePayload } = require("../src/lib/validation");

const valid = { email: "a@b.pl", topic: "Hi", content: "Hello", token: "t" };

test("escapeHtml neutralises markup", () => {
  assert.strictEqual(
    escapeHtml(`<a href="x">&'</a>`),
    "&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;"
  );
});

test("toSingleLine strips header-injection characters", () => {
  assert.strictEqual(toSingleLine("Hi\r\nBcc: evil@x.com"), "Hi Bcc: evil@x.com");
});

test("validatePayload accepts a valid payload", () => {
  assert.deepStrictEqual(validatePayload(valid).value, valid);
});

test("validatePayload rejects bad input", () => {
  assert.ok(validatePayload(null).error);
  assert.ok(validatePayload({ ...valid, email: "not-an-email" }).error);
  assert.ok(validatePayload({ ...valid, email: "a@b.pl\nBcc: x@y.pl" }).error);
  assert.ok(validatePayload({ ...valid, content: "x".repeat(2001) }).error);
  assert.ok(validatePayload({ ...valid, topic: 5 }).error);
  assert.ok(validatePayload({ ...valid, token: "" }).error);
});

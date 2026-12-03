import assert from "node:assert/strict";
import test from "node:test";
import nodemailer from "nodemailer";
import getInTouch from "../pages/api/getInTouch.ts";

test("contact submissions send visitor content as plain text", async (t) => {
  const sendMail = t.mock.fn(async () => ({ messageId: "fixture-message" }));
  t.mock.method(nodemailer, "createTransport", () => ({ sendMail }));

  const contact = {
    name: "Sample Visitor",
    email: "visitor@example.test",
    message: "Please keep <strong>this formatting example</strong> verbatim.",
  };
  const response = {
    status: t.mock.fn(() => response),
    json: t.mock.fn(),
  };
  await getInTouch({ body: { contact } }, response);

  assert.equal(sendMail.mock.callCount(), 1);
  const [message] = sendMail.mock.calls[0].arguments;
  assert.equal(message.text, `New portfolio message\n\nFrom: ${contact.name}\nEmail: ${contact.email}\nMessage: ${contact.message}`);
  assert.equal(Object.hasOwn(message, "html"), false);
  assert.equal(response.status.mock.calls[0].arguments[0], 200);
});

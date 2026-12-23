import nodemailer from "nodemailer";
import { verifyCaptcha } from "@/lib/contactCaptcha";

const subjects = {
  support: "Support",
  feedback: "Feedback",
  partnership: "Partnership",
  other: "Other",
};

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

function jsonError(error, status, code) {
  return Response.json({ error, code }, { status });
}

export async function POST(request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 12000) {
    return jsonError("The submitted message is too large.", 413);
  }

  let fields;
  try {
    const body = await request.text();
    if (Buffer.byteLength(body, "utf8") > 12000) {
      return jsonError("The submitted message is too large.", 413);
    }
    fields = JSON.parse(body);
  } catch {
    return jsonError("Please check the form and try again.", 400);
  }

  if (!fields || typeof fields !== "object" || Array.isArray(fields)) {
    return jsonError("Please check the form and try again.", 400);
  }

  const firstName =
    typeof fields.firstName === "string" ? fields.firstName.trim() : "";
  const lastName =
    typeof fields.lastName === "string" ? fields.lastName.trim() : "";
  const email = typeof fields.email === "string" ? fields.email.trim() : "";
  const subject = typeof fields.subject === "string" ? fields.subject : "";
  const message =
    typeof fields.message === "string" ? fields.message.trim() : "";

  if (
    !firstName ||
    !lastName ||
    !email ||
    !Object.hasOwn(subjects, subject) ||
    !message ||
    firstName.length > 80 ||
    lastName.length > 80 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    message.length > 5000
  ) {
    return jsonError("Please complete every field with valid information.", 400);
  }

  if (!verifyCaptcha(fields.captchaToken, fields.captchaAnswer)) {
    return jsonError(
      "The security code is incorrect or has expired. Please try a new one.",
      400,
      "INVALID_CAPTCHA",
    );
  }

  const sender = process.env.EMAIL?.trim();
  const password = process.env.APP_PASSWORD?.replace(/\s/g, "");
  if (!sender || !password) {
    console.error("Contact form email credentials are not configured");
    return jsonError(
      "Message delivery is temporarily unavailable. Please try again later.",
      503,
    );
  }

  const fullName = `${firstName} ${lastName}`;
  const safeName = escapeHtml(fullName);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subjects[subject]);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");
  const submittedAt = new Date().toLocaleString("en-US", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "UTC",
  });
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: sender, pass: password },
  });

  try {
    await transporter.sendMail({
      from: `"SongLume Contact" <${sender}>`,
      to: sender,
      replyTo: email,
      subject: `New SongLume contact — ${subjects[subject]}`,
      text: [
        "New contact message from the SongLume music website",
        "",
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Subject: ${subjects[subject]}`,
        `Submitted: ${submittedAt} UTC`,
        "",
        "Message:",
        message,
        "",
        "Submitted via SongLume, the AI music creation website.",
      ].join("\n"),
      html: `<!doctype html>
<html>
  <body style="margin:0;background:#0d0d0d;padding:32px 16px;font-family:Arial,sans-serif;color:#f5f5f5">
    <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;max-width:640px;margin:0 auto;background:#1e1e1e;border:1px solid #383838;border-radius:16px;overflow:hidden">
      <tr>
        <td style="padding:28px 32px;border-bottom:3px solid #ff3d81;background:#1e1e1e;color:#ffffff">
          <p style="margin:0 0 8px;color:#d3bbff;font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase">SongLume | AI Music Creation</p>
          <h1 style="margin:0;font-size:24px;line-height:1.3">New contact message</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:28px 32px">
          <p style="margin:0 0 20px;color:#d4d4d4;font-size:14px">A visitor used the contact form on SongLume, the AI music creation website.</p>
          <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;font-size:14px;line-height:1.6">
            <tr><td style="padding:10px 0;color:#a3a3a3;width:110px">Name</td><td style="padding:10px 0;color:#f5f5f5;font-weight:bold">${safeName}</td></tr>
            <tr><td style="padding:10px 0;color:#a3a3a3">Email</td><td style="padding:10px 0"><a href="mailto:${safeEmail}" style="color:#d3bbff">${safeEmail}</a></td></tr>
            <tr><td style="padding:10px 0;color:#a3a3a3">Subject</td><td style="padding:10px 0;color:#f5f5f5;font-weight:bold">${safeSubject}</td></tr>
            <tr><td style="padding:10px 0;color:#a3a3a3">Received</td><td style="padding:10px 0;color:#f5f5f5">${submittedAt} UTC</td></tr>
          </table>
          <div style="margin-top:20px;padding:20px;border:1px solid #383838;border-radius:12px;background:#292929">
            <p style="margin:0 0 10px;color:#ff6b9a;font-size:13px;font-weight:bold;text-transform:uppercase">Message</p>
            <p style="margin:0;color:#f5f5f5;font-size:15px;line-height:1.7;overflow-wrap:anywhere">${safeMessage}</p>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:18px 32px;border-top:1px solid #383838;color:#a3a3a3;font-size:12px">Submitted via SongLume, the AI music creation website.</td>
      </tr>
    </table>
  </body>
</html>`,
    });
  } catch (error) {
    console.error("Contact form email delivery failed:", error);
    return jsonError(
      "We couldn't send your message right now. Please try again later.",
      502,
    );
  }

  return Response.json({
    message:
      "Thanks for reaching out to SongLume. We've received your message, and our team will get back to you soon.",
  });
}

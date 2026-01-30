import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const TO_EMAIL = "batista.simons1@gmail.com";
const FROM_NAME = "Batista Simons";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, interestType, message } = body;

    if (!name?.trim() || !email?.trim()) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const ip = getClientIp(request);

    // Create transporter using Gmail
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER || "",
        pass: process.env.GMAIL_APP_PASSWORD || "",
      },
    });

    const html = `
      <h2>New inquiry from Brownstone landing page</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Interest:</strong> ${escapeHtml(interestType || "—")}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(message || "—")}</p>
      <hr />
      <p><strong>IP address:</strong> ${escapeHtml(ip)}</p>
      <p><em>Use the IP to approximate location for lead qualification.</em></p>
    `;

    const fromAddress = `"${FROM_NAME}" <${process.env.GMAIL_USER}>`;

    // Send to you
    await transporter.sendMail({
      from: fromAddress,
      to: TO_EMAIL,
      subject: `Brownstone inquiry: ${escapeHtml(name)}`,
      html,
    });

    // Logo URL (public so it displays in email)
    const logoUrl = "https://files.agrotalenthub.com/1213e4b7-d3d7-4a84-856a-380fae3719f8/bs%20logo%20vertical.png";

    // Attractive confirmation email to submitter
    const confirmHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0; padding:0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f7f7f6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f7f7f6; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 520px; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 24px rgba(43, 31, 24, 0.08);">
          <tr>
            <td style="padding: 40px 40px 24px 40px; text-align: center; background-color: #ffffff;">
              <img src="${escapeHtml(logoUrl)}" alt="Brownstone Construction" width="160" height="auto" style="display: block; margin: 0 auto; max-height: 56px; width: auto;" />
            </td>
          </tr>
          <tr>
            <td style="padding: 0 40px 32px 40px; text-align: center;">
              <p style="margin: 0 0 8px 0; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #7a6a5c;">Reinventing Africa's Future, Brick by Brick</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 0 40px 24px 40px;">
              <p style="margin: 0 0 16px 0; font-size: 18px; line-height: 1.5; color: #2b1f18;">Thank you for your interest in Brownstone Construction Firm.</p>
              <p style="margin: 0 0 24px 0; font-size: 16px; line-height: 1.6; color: #7a6a5c;">We have received your details and will be in touch shortly.</p>
            </td>
          </tr>
          <tr>
            <td style="padding: 0 40px 40px 40px; text-align: center;">
              <a href="https://brownstoneltd.com/contact" style="display: inline-block; padding: 14px 28px; background-color: #2b1f18; color: #f3efe9; text-decoration: none; font-size: 14px; font-weight: 600; letter-spacing: 0.05em; border-radius: 60px;">Contact us</a>
              <p style="margin: 24px 0 0 0; font-size: 13px; color: #7a6a5c;">
                <a href="https://brownstoneltd.com" style="color: #2b1f18; text-decoration: none;">brownstoneltd.com</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    try {
      await transporter.sendMail({
        from: fromAddress,
        to: email.trim(),
        subject: "We received your inquiry — Brownstone Construction",
        html: confirmHtml,
      });
    } catch (e) {
      console.error("Confirmation email error:", e);
      // Don't fail the request; lead still reached you
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("Contact API error:", e);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

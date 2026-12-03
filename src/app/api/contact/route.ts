import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  message?: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const phone = body.phone?.trim() || "";
    const projectType = body.projectType?.trim() || "Interior Consultation";
    const message = body.message?.trim() || "";

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || "info@dreamnestwood.com";
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpPort = Number(process.env.SMTP_PORT || "587");

    const subject = `New Consultation Inquiry: ${projectType} — ${name}`;
    const plainText = [
      `New Consultation Request from DreamNest Wood Website`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `Project Type: ${projectType}`,
      `Message: ${message || "No additional notes"}`,
    ].join("\n");

    const mailtoUrl = `mailto:${toEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(plainText)}`;

    // Send via SMTP if configured in environment variables
    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"DreamNest Wood Website" <${smtpUser}>`,
        to: toEmail,
        replyTo: email || undefined,
        subject,
        text: plainText,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 24px; border: 1px solid #E7DCC8; border-radius: 16px; background: #F8F6F2; color: #1A1A1A;">
            <h2 style="color: #C89B63; margin-top: 0;">DreamNest Wood — New Consultation Request</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Phone / WhatsApp:</strong> ${phone}</p>
            <p><strong>Email:</strong> ${email || "Not provided"}</p>
            <p><strong>Project Type:</strong> ${projectType}</p>
            <p><strong>Details:</strong><br/>${message || "No additional notes"}</p>
          </div>
        `,
      });

      return NextResponse.json({
        ok: true,
        mode: "smtp",
        mailtoUrl,
      });
    }

    // Graceful fallback when SMTP env vars are not set yet
    return NextResponse.json({
      ok: true,
      mode: "mailto_fallback",
      mailtoUrl,
    });
  } catch (err) {
    console.error("Contact email error:", err);
    return NextResponse.json(
      { error: "Failed to process consultation inquiry." },
      { status: 500 }
    );
  }
}

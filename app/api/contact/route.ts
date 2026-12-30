// app/api/contact/route.ts
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    // Basic presence + type checks
    if (
      !name ||
      !email ||
      !message ||
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string"
    ) {
      return NextResponse.json(
        { error: "Missing or invalid fields." },
        { status: 400 }
      );
    }

    // Very simple email format check (still not "proof", just sanity)
    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Optional: length limits to avoid abuse
    if (name.length > 100 || email.length > 254 || message.length > 5000) {
      return NextResponse.json(
        { error: "Input too long." },
        { status: 400 }
      );
    }

    // Ensure required env vars exist
    if (
      !process.env.GMAIL_USER ||
      !process.env.GMAIL_APP_PASSWORD ||
      !process.env.CONTACT_TO_EMAIL
    ) {
      console.error("Missing mail env configuration");
      return NextResponse.json(
        { error: "Mail service not configured." },
        { status: 500 }
      );
    }

    const fromAddress =
      process.env.FROM_EMAIL || process.env.GMAIL_USER; // fallback to GMAIL_USER

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"GDG on Campus Zurich" <${fromAddress}>`, // always YOUR address
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: email, // user email only here, never as real "from"
      subject: `New message from ${name} via GDG Website`,
      text: [
        `From: ${name} <${email}>`,
        "",
        message,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message." },
      { status: 500 }
    );
  }
}

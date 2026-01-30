import nodemailer from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";

export type ContactEmailPayload = {
  name: string;
  email: string;
  message: string;
};

const REQUIRED_ENV_VARS = [
  "MAIL_HOST",
  "MAIL_PORT",
  "MAIL_USERNAME",
  "MAIL_PASSWORD",
  "MAIL_FROM_ADDRESS",
  "MAIL_TO_ADDRESS",
];

function assertMailerConfig() {
  const missing = REQUIRED_ENV_VARS.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(`Missing mail environment variables: ${missing.join(", ")}`);
  }

  const port = Number(process.env.MAIL_PORT);
  if (Number.isNaN(port)) {
    throw new Error("MAIL_PORT must be a valid number");
  }

  const encryption = process.env.MAIL_ENCRYPTION?.toLowerCase();
  const secure = encryption === "ssl";
  const requireTLS = encryption === "tls";

  const config: SMTPTransport.Options = {
    host: process.env.MAIL_HOST,
    port,
    secure,
    requireTLS,
    auth: {
      user: process.env.MAIL_USERNAME!,
      pass: process.env.MAIL_PASSWORD!,
    },
  };

  return config;
}

const globalForMailer = globalThis as typeof globalThis & {
  __contactMailer?: nodemailer.Transporter;
};

function getTransporter() {
  if (!globalForMailer.__contactMailer) {
    globalForMailer.__contactMailer = nodemailer.createTransport(assertMailerConfig());
  }
  return globalForMailer.__contactMailer;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactEmail(payload: ContactEmailPayload) {
  const transporter = getTransporter();
  const fromName = process.env.MAIL_FROM_NAME ?? "Portfolio";
  const from = `${fromName} <${process.env.MAIL_FROM_ADDRESS}>`;
  const to = process.env.MAIL_TO_ADDRESS!;

  const plainText = `You have a new contact form submission.\n\nName: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`;
  const htmlContent = `
    <p>You have a new contact form submission.</p>
    <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(payload.message).replace(/\n/g, "<br/>")}</p>
  `;

  await transporter.sendMail({
    from,
    to,
    replyTo: `${payload.name} <${payload.email}>`,
    subject: `New portfolio contact from ${payload.name}`,
    text: plainText,
    html: htmlContent,
  });
}

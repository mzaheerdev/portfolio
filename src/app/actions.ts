"use server";

import nodemailer from "nodemailer";

type ContactFormState = {
  message: string | null;
  errors: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
};

const EMAIL_USER = "mzaheerkhan000@gmail.com";
const EMAIL_PASS = "naur gifl crmt jylj";

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const name = formData.get("name")?.toString().trim() || "";
  const email = formData.get("email")?.toString().trim() || "";
  const message = formData.get("message")?.toString().trim() || "";

  const errors: ContactFormState["errors"] = {};

  if (!name) {
    errors.name = ["Name is required"];
  }

  if (!email) {
    errors.email = ["Email is required"];
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = ["Please enter a valid email address"];
  }

  if (!message) {
    errors.message = ["Message is required"];
  } else if (message.length < 10) {
    errors.message = ["Message must be at least 10 characters long"];
  }

  if (Object.keys(errors).length > 0) {
    return {
      message: "Please fix the errors and try again.",
      errors,
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact Form" <${process.env.EMAIL_USER}>`,
      to: "mzaheerkhan000@gmail.com",
      replyTo: email,
      subject: `New Portfolio Message from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Message:</strong></p>
          <div style="padding: 12px; background: #f5f5f5; border-radius: 8px; white-space: pre-wrap;">
            ${escapeHtml(message)}
          </div>
        </div>
      `,
    });

    return {
      message: "Your message has been sent successfully.",
      errors: {},
    };
  } catch (error) {
    console.error("Email send error:", error);

    return {
      message: "Failed to send message. Please try again later.",
      errors: {},
    };
  }
}

function escapeHtml(str: string) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

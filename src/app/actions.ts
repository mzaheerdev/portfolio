"use server";

import { z } from "zod";
import { sendContactEmail } from "@/lib/mailer";

type ContactFormState = {
  message: string | null;
  errors: Record<string, string[]>;
};

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export async function submitContactForm(prevState: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Please correct the errors and try again.",
    };
  }

  try {
    await sendContactEmail(validatedFields.data);
  } catch (error) {
    console.error("Failed to send contact form email", error);
    return {
      errors: {},
      message: "We couldn't send your message right now. Please try again later.",
    };
  }

  return { message: "Your message has been sent successfully!", errors: {} };
}

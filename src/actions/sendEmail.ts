"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  try {
    await resend.emails.send({
      from: "From Portfolio <onboarding@resend.dev>",
      to: "aleksi.svaridze82@gmail.com",
      subject: `ახალი შეტყობინება: ${name}`,
      replyTo: email,
      text: `სახელი: ${name}\nმეილი: ${email}\n\n\nშეტყობინება:\n${message}`,
    });

    console.log(message);
  } catch (error) {
    // return { success: false, error };
    console.log(error);
  }
}

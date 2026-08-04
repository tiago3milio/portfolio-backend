import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const deliverEmail = String(process.env.CONTACT_EMAIL);

export async function sendEmail(subject: string, html: string) {
  const { data, error } = await resend.emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to: [deliverEmail],
    subject: subject,
    html: html,
  });

  if (error) {
    return console.error({ error });
  }

  console.log({ data });
}

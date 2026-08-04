import { ContactDTO } from "./contact.schema";
import { sendEmail } from "../../services/mail.service";

export const contactService = {
  async send(data: ContactDTO) {
    await sendEmail(
      "Nova mensagem recebida pelo seu portfólio",
      `<h2 style="color: #2563eb; margin-bottom: 16px;">
  📩 Nova mensagem recebida pelo seu portfólio
</h2>

<p style="font-size: 16px; color: #374151; line-height: 1.6;">
  Olá!
</p>

<p style="font-size: 16px; color: #374151; line-height: 1.6;">
  Você recebeu uma nova mensagem através do formulário de contato do seu
  portfólio. Abaixo estão as informações enviadas pelo visitante.
</p>

<div
  style="
    margin: 24px 0;
    padding: 20px;
    border: 1px solid #e5e7eb;
    border-radius: 10px;
    background-color: #f9fafb;
  "
>
  <p style="margin: 0 0 12px;">
    <strong>👤 Nome:</strong> ${data.name}
  </p>

  <p style="margin: 0 0 12px;">
    <strong>📌 Assunto:</strong> ${data.subject}
  </p>

  <p style="margin: 0 0 12px;">
    <strong>✉️ E-mail:</strong>
    <a
      href="mailto:${data.email}"
      style="color: #2563eb; text-decoration: none;"
    >
      ${data.email}
    </a>
  </p>

  <p style="margin: 0 0 8px;">
    <strong>💬 Mensagem:</strong>
  </p>

  <div
    style="
      padding: 16px;
      background: #ffffff;
      border-left: 4px solid #2563eb;
      border-radius: 6px;
      white-space: pre-wrap;
      line-height: 1.7;
      color: #374151;
    "
  >
    ${data.message}
  </div>
</div>

<p style="font-size: 15px; color: #374151; line-height: 1.6;">
  Caso deseje responder, basta utilizar o e-mail informado acima ou clicar no
  endereço de e-mail para abrir seu cliente de e-mail padrão.
</p>

<hr
  style="
    border: none;
    border-top: 1px solid #e5e7eb;
    margin: 32px 0;
  "
/>

<p style="font-size: 13px; color: #6b7280; line-height: 1.5;">
  Este e-mail foi gerado automaticamente pelo formulário de contato do seu
  portfólio. Se você não esperava receber esta mensagem, verifique as
  configurações do formulário ou do serviço de envio de e-mails.
</p>
    `,
    );
  },
};

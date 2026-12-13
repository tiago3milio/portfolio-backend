import { ContactDTO } from "./contact.schema";
import { sendEmail } from "../../services/mail.service";
import { contactRepository } from "./contact.repository";
import { AppError } from "../../errors/app.error";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const contactService = {
  async send(data: ContactDTO) {
    // Always persist the message in the database first
    const saved = await contactRepository.create(data);

    // Best-effort email notification so DB inbox never fails if mail service is unconfigured
    try {
      await sendEmail(
        "Nova mensagem recebida pelo seu portfólio",
        `<h2 style="color: #6366f1; margin-bottom: 16px;">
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
    <strong>👤 Nome:</strong> ${escapeHtml(data.name)}
  </p>

  <p style="margin: 0 0 12px;">
    <strong>📌 Assunto:</strong> ${escapeHtml(data.subject)}
  </p>

  <p style="margin: 0 0 12px;">
    <strong>✉️ E-mail:</strong>
    <a
      href="mailto:${escapeHtml(data.email)}"
      style="color: #6366f1; text-decoration: none;"
    >
      ${escapeHtml(data.email)}
    </a>
  </p>

  <p style="margin: 0 0 8px;">
    <strong>💬 Mensagem:</strong>
  </p>

  <div
    style="
      padding: 16px;
      background: #ffffff;
      border-left: 4px solid #6366f1;
      border-radius: 6px;
      white-space: pre-wrap;
      line-height: 1.7;
      color: #374151;
    "
  >
    ${escapeHtml(data.message)}
  </div>
</div>`,
      );
    } catch (error) {
      console.warn("Aviso: mensagem gravada na BD, mas falha ao enviar e-mail:", error);
    }

    return saved;
  },

  async getAll() {
    return contactRepository.findMany();
  },

  async markRead(id: string, read: boolean) {
    const existing = await contactRepository.findById(id);
    if (!existing) {
      throw new AppError("Mensagem não encontrada.", 404);
    }
    return contactRepository.updateRead(id, read);
  },

  async delete(id: string) {
    const existing = await contactRepository.findById(id);
    if (!existing) {
      throw new AppError("Mensagem não encontrada.", 404);
    }
    return contactRepository.delete(id);
  },
};

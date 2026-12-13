import { FastifyReply, FastifyRequest } from "fastify";
import { contactSchema, updateContactReadSchema } from "./contact.schema";
import { contactService } from "./contact.service";

export const contactController = {
  async send(request: FastifyRequest, reply: FastifyReply) {
    const data = contactSchema.parse(request.body);

    await contactService.send(data);

    return reply.status(200).send({
      message: "Mensagem enviada com sucesso.",
    });
  },

  async index(_request: FastifyRequest, reply: FastifyReply) {
    const messages = await contactService.getAll();
    return reply.status(200).send(messages);
  },

  async markRead(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const { read } = updateContactReadSchema.parse(request.body);
    const updated = await contactService.markRead(id, read);
    return reply.status(200).send(updated);
  },

  async delete(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    await contactService.delete(id);
    return reply.status(204).send();
  },
};

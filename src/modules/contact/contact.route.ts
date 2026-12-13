import { FastifyInstance } from "fastify";
import { contactController } from "./contact.controller";
import {
  contactMessageSchema,
  contactResponseSchema,
  contactSchema,
  updateContactReadSchema,
} from "./contact.schema";
import { authenticate } from "../../middlewares/authenticate";

export async function contactRoutes(app: FastifyInstance) {
  app.post(
    "/",
    {
      config: {
        rateLimit: {
          max: 5,
          timeWindow: "1 hour",
        },
      },
      schema: {
        tags: ["Contact"],
        summary: "Enviar mensagem de contacto",
        body: contactSchema,
        response: {
          200: contactResponseSchema,
        },
      },
    },
    contactController.send,
  );

  app.get(
    "/",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Contact"],
        summary: "Listar mensagens recebidas (admin)",
        security: [{ bearerAuth: [] }],
        response: {
          200: contactMessageSchema.array(),
        },
      },
    },
    contactController.index,
  );

  app.patch(
    "/:id/read",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Contact"],
        summary: "Marcar mensagem como lida ou não lida",
        security: [{ bearerAuth: [] }],
        body: updateContactReadSchema,
        response: {
          200: contactMessageSchema,
        },
      },
    },
    contactController.markRead,
  );

  app.delete(
    "/:id",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Contact"],
        summary: "Eliminar mensagem de contacto",
        security: [{ bearerAuth: [] }],
      },
    },
    contactController.delete,
  );
}

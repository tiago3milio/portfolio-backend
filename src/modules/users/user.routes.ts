import { FastifyInstance } from "fastify";
import { userController } from "./user.controller";
import {
  createUserSchema,
  publicProfileResponseSchema,
  updateUserSchema,
  userResponseSchema,
} from "./user.schema";
import { authenticate } from "../../middlewares/authenticate";

export const userRoutes = (app: FastifyInstance) => {
  app.post(
    "/",
    {
      config: {
        rateLimit: {
          max: 5,
          timeWindow: "1 minute",
        },
      },
      schema: {
        tags: ["Users"],
        summary: "Create a new user",
        body: createUserSchema,
        response: { 201: userResponseSchema },
      },
    },
    userController.create,
  );

  app.get(
    "/public",
    {
      schema: {
        tags: ["Users"],
        summary: "Get public portfolio profile",
        response: { 200: publicProfileResponseSchema },
      },
    },
    userController.showPublic,
  );

  app.get(
    "/public/cv",
    {
      schema: {
        tags: ["Users"],
        summary: "View or download public portfolio CV (PDF)",
      },
    },
    userController.showPublicCv,
  );

  app.get(
    "/me",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Users"],
        summary: "Get authenticated user",
        security: [{ bearerAuth: [] }],
        response: { 200: userResponseSchema },
      },
    },
    userController.showById,
  );

  app.patch(
    "/me",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Users"],
        summary: "Update authenticated user profile",
        security: [{ bearerAuth: [] }],
        body: updateUserSchema,
        response: { 200: userResponseSchema },
      },
    },
    userController.update,
  );

  app.patch(
    "/upload/avatar",
    {
      onRequest: [authenticate],
      schema: {
        tags: ["Users"],
        summary: "Atualizar avatar",
        security: [{ bearerAuth: [] }],
      },
    },
    userController.updateAvatar,
  );

  app.delete(
    "/delete/avatar",
    {
      onRequest: [authenticate],
      schema: {
        tags: ["Users"],
        summary: "Remover avatar",
        security: [{ bearerAuth: [] }],
      },
    },
    userController.removeAvatar,
  );

  app.patch(
    "/upload/cv",
    {
      onRequest: [authenticate],
      schema: {
        tags: ["Users"],
        summary: "Carregar currículo em PDF",
        security: [{ bearerAuth: [] }],
      },
    },
    userController.updateCv,
  );

  app.delete(
    "/delete/cv",
    {
      onRequest: [authenticate],
      schema: {
        tags: ["Users"],
        summary: "Remover currículo",
        security: [{ bearerAuth: [] }],
      },
    },
    userController.removeCv,
  );

  app.delete(
    "/:id?",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Users"],
        summary: "Delete user",
        security: [{ bearerAuth: [] }],
      },
    },
    userController.delete,
  );
};

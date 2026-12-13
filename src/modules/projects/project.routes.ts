import { FastifyInstance } from "fastify";
import { projectController } from "./project.controllers";
import {
  createProjectSchema,
  projectResponseSchema,
  reorderProjectsSchema,
  updateProjectSchema,
} from "./project.schema";
import { authenticate } from "../../middlewares/authenticate";

export const projectRoutes = (app: FastifyInstance) => {
  app.post(
    "/",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Projects"],
        summary: "Create a new project",
        security: [{ bearerAuth: [] }],
        body: createProjectSchema,
        response: {
          201: projectResponseSchema,
        },
      },
    },
    projectController.create,
  );

  app.get(
    "/",
    {
      schema: {
        tags: ["Projects"],
        summary: "Get all published projects (public portfolio)",
        response: {
          200: projectResponseSchema.array(),
        },
      },
    },
    projectController.index,
  );

  app.get(
    "/admin",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Projects"],
        summary: "Get all projects including drafts (admin)",
        security: [{ bearerAuth: [] }],
        response: {
          200: projectResponseSchema.array(),
        },
      },
    },
    projectController.indexAdmin,
  );

  app.patch(
    "/reorder",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Projects"],
        summary: "Reorder projects",
        security: [{ bearerAuth: [] }],
        body: reorderProjectsSchema,
        response: {
          200: projectResponseSchema.array(),
        },
      },
    },
    projectController.reorder,
  );

  app.get(
    "/:id",
    {
      schema: {
        tags: ["Projects"],
        summary: "Get a project by ID",
        response: {
          200: projectResponseSchema,
        },
      },
    },
    projectController.show,
  );

  app.patch(
    "/update/:id",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Projects"],
        summary: "Update a project",
        security: [{ bearerAuth: [] }],
        body: updateProjectSchema,
        response: {
          200: projectResponseSchema,
        },
      },
    },
    projectController.update,
  );

  app.patch(
    "/upload/:id",
    {
      onRequest: [authenticate],
      schema: {
        tags: ["Upload"],
        summary: "Upload de uma imagem",
        security: [{ bearerAuth: [] }],
      },
    },
    projectController.updateThumbnail,
  );

  app.delete(
    "/remove/:id",
    {
      onRequest: [authenticate],
      schema: {
        tags: ["Upload"],
        summary: "Remove thumbnail",
        security: [{ bearerAuth: [] }],
      },
    },
    projectController.removeThumbnail,
  );

  app.delete(
    "/delete/:id",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Projects"],
        summary: "Delete a project",
        security: [{ bearerAuth: [] }],
      },
    },
    projectController.delete,
  );
};

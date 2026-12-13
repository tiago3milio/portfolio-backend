import { FastifyInstance } from "fastify";
import { authenticate } from "../../middlewares/authenticate";
import { skillsController } from "./skills.controller";
import {
  createSkillCategorySchema,
  reorderSkillCategoriesSchema,
  skillCategoryParamsSchema,
  skillCategoryResponseSchema,
  skillSectionResponseSchema,
  updateSkillCategorySchema,
  updateSkillSectionSchema,
} from "./skills.schema";

export const skillsRoutes = (app: FastifyInstance) => {
  app.get(
    "/",
    {
      schema: {
        tags: ["Skills"],
        summary: "Get public Stack Tecnológico section and categories",
        response: {
          200: skillSectionResponseSchema,
        },
      },
    },
    skillsController.index,
  );

  app.patch(
    "/section",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Skills"],
        summary: "Update Stack Tecnológico section subtitle and footer note",
        security: [{ bearerAuth: [] }],
        body: updateSkillSectionSchema,
        response: {
          200: skillSectionResponseSchema,
        },
      },
    },
    skillsController.updateSection,
  );

  app.post(
    "/categories",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Skills"],
        summary: "Create a new skill category",
        security: [{ bearerAuth: [] }],
        body: createSkillCategorySchema,
        response: {
          201: skillCategoryResponseSchema,
        },
      },
    },
    skillsController.createCategory,
  );

  app.patch(
    "/categories/reorder",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Skills"],
        summary: "Reorder skill categories",
        security: [{ bearerAuth: [] }],
        body: reorderSkillCategoriesSchema,
        response: {
          200: skillCategoryResponseSchema.array(),
        },
      },
    },
    skillsController.reorderCategories,
  );

  app.patch(
    "/categories/:id",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Skills"],
        summary: "Update a skill category title and/or technologies",
        security: [{ bearerAuth: [] }],
        params: skillCategoryParamsSchema,
        body: updateSkillCategorySchema,
        response: {
          200: skillCategoryResponseSchema,
        },
      },
    },
    skillsController.updateCategory,
  );

  app.delete(
    "/categories/:id",
    {
      onRequest: authenticate,
      schema: {
        tags: ["Skills"],
        summary: "Delete a skill category",
        security: [{ bearerAuth: [] }],
        params: skillCategoryParamsSchema,
      },
    },
    skillsController.deleteCategory,
  );
};

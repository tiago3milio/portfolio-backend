import { FastifyReply, FastifyRequest } from "fastify";
import { skillsService } from "./skills.service";
import {
  createSkillCategorySchema,
  reorderSkillCategoriesSchema,
  skillCategoryParamsSchema,
  updateSkillCategorySchema,
  updateSkillSectionSchema,
} from "./skills.schema";

export const skillsController = {
  async index(_request: FastifyRequest, reply: FastifyReply) {
    const section = await skillsService.getSection();
    return reply.status(200).send(section);
  },

  async updateSection(request: FastifyRequest, reply: FastifyReply) {
    const data = updateSkillSectionSchema.parse(request.body);
    const section = await skillsService.updateSection(data);
    return reply.status(200).send(section);
  },

  async createCategory(request: FastifyRequest, reply: FastifyReply) {
    const data = createSkillCategorySchema.parse(request.body);
    const category = await skillsService.createCategory(data);
    return reply.status(201).send(category);
  },

  async updateCategory(request: FastifyRequest, reply: FastifyReply) {
    const { id } = skillCategoryParamsSchema.parse(request.params);
    const data = updateSkillCategorySchema.parse(request.body);
    const category = await skillsService.updateCategory(id, data);
    return reply.status(200).send(category);
  },

  async deleteCategory(request: FastifyRequest, reply: FastifyReply) {
    const { id } = skillCategoryParamsSchema.parse(request.params);
    await skillsService.deleteCategory(id);
    return reply.status(204).send();
  },

  async reorderCategories(request: FastifyRequest, reply: FastifyReply) {
    const { orderedIds } = reorderSkillCategoriesSchema.parse(request.body);
    const categories = await skillsService.reorderCategories(orderedIds);
    return reply.status(200).send(categories);
  },
};

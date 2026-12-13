import { FastifyReply, FastifyRequest } from "fastify";
import { projectService } from "./project.services";
import {
  createProjectSchema,
  reorderProjectsSchema,
  updateProjectSchema,
} from "./project.schema";
import { AppError } from "../../errors/app.error";

export const projectController = {
  async create(request: FastifyRequest, reply: FastifyReply) {
    const data = createProjectSchema.parse(request.body);
    const res = await projectService.createProject(data);
    return reply.status(201).send(res);
  },

  async index(_request: FastifyRequest, reply: FastifyReply) {
    const projects = await projectService.getAllPublic();
    return reply.status(200).send(projects);
  },

  async indexAdmin(_request: FastifyRequest, reply: FastifyReply) {
    const projects = await projectService.getAllAdmin();
    return reply.status(200).send(projects);
  },

  async show(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const project = await projectService.getById(id);
    return reply.status(200).send(project);
  },

  async update(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    const data = updateProjectSchema.parse(request.body);
    const updated = await projectService.updateProject(id, data);
    return reply.status(200).send(updated);
  },

  async reorder(request: FastifyRequest, reply: FastifyReply) {
    const { orderedIds } = reorderProjectsSchema.parse(request.body);
    const projects = await projectService.reorderProjects(orderedIds);
    return reply.status(200).send(projects);
  },

  async updateThumbnail(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };

    const file = await request.file();

    if (!file) {
      throw new AppError("Nenhuma imagem enviada.");
    }

    const project = await projectService.updateThumbnail(id, file);

    return reply.send(project);
  },

  async removeThumbnail(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };

    await projectService.removeThumbnail(id);

    return reply.status(204).send();
  },

  async delete(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: string };
    await projectService.deleteProject(id);
    return reply.status(204).send();
  },
};

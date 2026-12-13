import { AppError } from "../../errors/app.error";
import { projectRepository } from "./project.repository";
import { CreateProjectDTO, UpdateProjectDTO } from "./project.schema";
import { MultipartFile } from "@fastify/multipart";
import { uploadService } from "../../services/upload.service";

export const projectService = {
  async createProject(data: CreateProjectDTO) {
    const existing = await projectRepository.findBySlug(data.slug);
    if (existing) {
      throw new AppError("Já existe um projeto com este slug!", 400);
    }

    const maxOrder = await projectRepository.getMaxOrder();
    const order = data.order ?? (maxOrder !== null ? maxOrder + 1 : 0);

    return projectRepository.create({
      ...data,
      order,
    });
  },

  async getAllPublic() {
    return projectRepository.findManyPublic();
  },

  async getAllAdmin() {
    return projectRepository.findManyAll();
  },

  async getById(id: string) {
    const project = await projectRepository.findUnique(id);

    if (!project) {
      throw new AppError("Projeto não encontrado", 404);
    }
    return project;
  },

  async updateProject(id: string, data: UpdateProjectDTO) {
    const project = await projectRepository.findUnique(id);
    if (!project) {
      throw new AppError("Projeto não encontrado", 404);
    }

    if (data.slug && data.slug !== project.slug) {
      const slugTaken = await projectRepository.findBySlug(data.slug);
      if (slugTaken && slugTaken.id !== id) {
        throw new AppError("Já existe outro projeto com este slug!", 400);
      }
    }

    return projectRepository.update(id, data);
  },

  async reorderProjects(orderedIds: string[]) {
    await projectRepository.reorder(orderedIds);
    return projectRepository.findManyAll();
  },

  async updateThumbnail(id: string, file: MultipartFile) {
    const project = await projectRepository.findUnique(id);

    if (!project) throw new AppError("Projeto não encontrado!", 404);

    if (project.thumbnailPublicId) {
      await uploadService.remove(project.thumbnailPublicId);
    }

    const image = await uploadService.upload(file, "portfolio/projects");

    return projectRepository.updateThumbnail(
      project.id,
      image.url,
      image.publicId,
    );
  },

  async removeThumbnail(id: string) {
    const project = await projectRepository.findUnique(id);

    if (!project) {
      throw new AppError("Projeto não encontrado.", 404);
    }

    if (!project.thumbnailPublicId) {
      return project;
    }

    await uploadService.remove(project.thumbnailPublicId);

    return projectRepository.updateThumbnail(project.id, null, null);
  },

  async deleteProject(id: string) {
    const project = await projectRepository.findUnique(id);
    if (!project) {
      throw new AppError("Projeto não encontrado", 404);
    }

    if (project.thumbnailPublicId) {
      try {
        await uploadService.remove(project.thumbnailPublicId);
      } catch {
        // Proceed with DB deletion even if remote asset cleanup fails
      }
    }

    return projectRepository.delete(id);
  },
};

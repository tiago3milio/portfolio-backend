import { AppError } from "../../errors/app.error";
import { skillsRepository } from "./skills.repository";
import {
  CreateSkillCategoryDTO,
  UpdateSkillCategoryDTO,
  UpdateSkillSectionDTO,
} from "./skills.schema";

const DEFAULT_SUBTITLE =
  "Tecnologias e ferramentas que utilizo para criar soluções digitais modernas e escaláveis";
const DEFAULT_FOOTER_NOTE =
  "// Sempre a aprender e a explorar novas tecnologias";

export const skillsService = {
  async getSection() {
    const [section, categories] = await Promise.all([
      skillsRepository.findSection(),
      skillsRepository.findAllCategories(),
    ]);

    return {
      subtitle: section?.subtitle ?? DEFAULT_SUBTITLE,
      footerNote: section?.footerNote ?? DEFAULT_FOOTER_NOTE,
      updatedAt: section?.updatedAt ?? new Date(),
      categories,
    };
  },

  async updateSection(data: UpdateSkillSectionDTO) {
    await skillsRepository.upsertSection(data);
    return this.getSection();
  },

  async createCategory(data: CreateSkillCategoryDTO) {
    const maxOrder = await skillsRepository.getMaxCategoryOrder();
    const order = maxOrder !== null ? maxOrder + 1 : 0;

    return skillsRepository.createCategory({
      ...data,
      order,
    });
  },

  async updateCategory(id: string, data: UpdateSkillCategoryDTO) {
    const existing = await skillsRepository.findCategoryById(id);
    if (!existing) {
      throw new AppError("Categoria não encontrada.", 404);
    }

    return skillsRepository.updateCategory(id, data);
  },

  async deleteCategory(id: string) {
    const existing = await skillsRepository.findCategoryById(id);
    if (!existing) {
      throw new AppError("Categoria não encontrada.", 404);
    }

    await skillsRepository.deleteCategory(id);
  },

  async reorderCategories(orderedIds: string[]) {
    const uniqueIds = Array.from(new Set(orderedIds));
    if (uniqueIds.length !== orderedIds.length) {
      throw new AppError("Lista de categorias contém IDs duplicados.", 400);
    }

    const found = await skillsRepository.findCategoriesByIds(uniqueIds);
    if (found.length !== uniqueIds.length) {
      throw new AppError(
        "Uma ou mais categorias não foram encontradas para reordenação.",
        404,
      );
    }

    await skillsRepository.reorderCategories(uniqueIds);
    return skillsRepository.findAllCategories();
  },
};

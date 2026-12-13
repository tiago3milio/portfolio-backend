import { prisma } from "../../../lib/prisma";
import {
  CreateSkillCategoryDTO,
  UpdateSkillCategoryDTO,
  UpdateSkillSectionDTO,
} from "./skills.schema";

const DEFAULT_SECTION_ID = "default";

export const skillsRepository = {
  async findSection() {
    return prisma.skillSection.findUnique({
      where: { id: DEFAULT_SECTION_ID },
    });
  },

  async upsertSection(data: UpdateSkillSectionDTO) {
    return prisma.skillSection.upsert({
      where: { id: DEFAULT_SECTION_ID },
      update: {
        subtitle: data.subtitle,
        footerNote: data.footerNote,
      },
      create: {
        id: DEFAULT_SECTION_ID,
        subtitle: data.subtitle,
        footerNote: data.footerNote,
      },
    });
  },

  async findAllCategories() {
    return prisma.skillCategory.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    });
  },

  async findCategoryById(id: string) {
    return prisma.skillCategory.findUnique({
      where: { id },
    });
  },

  async findCategoriesByIds(ids: string[]) {
    return prisma.skillCategory.findMany({
      where: { id: { in: ids } },
      select: { id: true },
    });
  },

  async getMaxCategoryOrder() {
    const result = await prisma.skillCategory.aggregate({
      _max: { order: true },
    });
    return result._max.order;
  },

  async createCategory(data: CreateSkillCategoryDTO & { order: number }) {
    return prisma.skillCategory.create({
      data,
    });
  },

  async updateCategory(id: string, data: UpdateSkillCategoryDTO) {
    return prisma.skillCategory.update({
      where: { id },
      data,
    });
  },

  async deleteCategory(id: string) {
    return prisma.skillCategory.delete({
      where: { id },
    });
  },

  async reorderCategories(orderedIds: string[]) {
    return prisma.$transaction(
      orderedIds.map((id, index) =>
        prisma.skillCategory.update({
          where: { id },
          data: { order: index },
        }),
      ),
    );
  },
};

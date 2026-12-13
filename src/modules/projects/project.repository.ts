import { prisma } from "../../../lib/prisma";
import { CreateProjectDTO, UpdateProjectDTO } from "./project.schema";

export const projectRepository = {
  async create(data: CreateProjectDTO & { order: number }) {
    return prisma.project.create({ data });
  },

  async findManyPublic() {
    return prisma.project.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
  },

  async findManyAll() {
    return prisma.project.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    });
  },

  async findUnique(id: string) {
    return prisma.project.findUnique({
      where: { id },
    });
  },

  async findBySlug(slug: string) {
    return prisma.project.findUnique({
      where: { slug },
    });
  },

  async getMaxOrder() {
    const result = await prisma.project.aggregate({
      _max: { order: true },
    });
    return result._max.order;
  },

  async reorder(orderedIds: string[]) {
    return prisma.$transaction(
      orderedIds.map((id, index) =>
        prisma.project.update({
          where: { id },
          data: { order: index },
        }),
      ),
    );
  },

  async updateThumbnail(
    id: string,
    thumbnail: string | null,
    thumbnailPublicId: string | null,
  ) {
    return prisma.project.update({
      where: { id },
      data: {
        thumbnail,
        thumbnailPublicId,
      },
    });
  },

  async update(id: string, data: UpdateProjectDTO) {
    return prisma.project.update({
      where: { id },
      data,
    });
  },

  async delete(id: string) {
    return prisma.project.delete({
      where: { id },
    });
  },
};

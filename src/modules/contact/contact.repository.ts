import { prisma } from "../../../lib/prisma";
import { ContactDTO } from "./contact.schema";

export const contactRepository = {
  async create(data: ContactDTO) {
    return prisma.contactMessage.create({ data });
  },

  async findMany() {
    return prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
  },

  async findById(id: string) {
    return prisma.contactMessage.findUnique({
      where: { id },
    });
  },

  async updateRead(id: string, read: boolean) {
    return prisma.contactMessage.update({
      where: { id },
      data: { read },
    });
  },

  async delete(id: string) {
    return prisma.contactMessage.delete({
      where: { id },
    });
  },
};

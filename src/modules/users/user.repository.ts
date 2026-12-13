import { prisma } from "../../../lib/prisma";
import { CreateUserDTO, UpdateUserDTO } from "./user.schema";

export const userRepository = {
  async create(data: CreateUserDTO) {
    return prisma.user.create({
      data,
    });
  },

  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: {
        email,
      },
    });
  },

  async findByName(name: string) {
    return prisma.user.findUnique({
      where: {
        name,
      },
    });
  },

  async findById(id: string) {
    return prisma.user.findUnique({
      where: {
        id,
      },
    });
  },

  async findPublicProfile() {
    const activeAdmin = await prisma.user.findFirst({
      where: { role: "ADMIN", isActive: true },
      orderBy: { createdAt: "asc" },
    });

    if (activeAdmin) return activeAdmin;

    return prisma.user.findFirst({
      where: { role: "ADMIN" },
      orderBy: { createdAt: "asc" },
    });
  },

  async update(id: string, data: UpdateUserDTO) {
    return prisma.user.update({
      where: {
        id,
      },
      data,
    });
  },

  async updateAvatar(
    id: string,
    avatarUrl: string | null,
    avatarPublicId: string | null,
  ) {
    return prisma.user.update({
      where: { id },
      data: { avatarUrl, avatarPublicId },
    });
  },

  async updateCv(
    id: string,
    cvUrl: string | null,
    cvPublicId: string | null,
  ) {
    return prisma.user.update({
      where: { id },
      data: { cvUrl, cvPublicId },
    });
  },

  async updatePassword(id: string, passwordHash: string) {
    return prisma.user.update({
      where: {
        id,
      },
      data: {
        passwordHash,
      },
    });
  },

  async delete(id: string) {
    return prisma.user.delete({
      where: {
        id,
      },
    });
  },
};

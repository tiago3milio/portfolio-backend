import { userRepository } from "./user.repository";
import { CreateUserDTO, UpdateUserDTO } from "./user.schema";
import { hashPassword } from "../../plugins/bcrypt";
import { AppError } from "../../errors/app.error";
import { uploadService } from "../../services/upload.service";
import { MultipartFile } from "@fastify/multipart";

export const userService = {
  async createUser(data: CreateUserDTO) {
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new AppError("Já existe um utilizador registado com e-mail", 409);
    }
    const hashedPassword = await hashPassword(data.passwordHash);
    return userRepository.create({ ...data, passwordHash: hashedPassword });
  },

  async getUserById(id: string) {
    if (!id) throw new Error("ID required");
    const user = await userRepository.findById(id);
    if (!user) {
      throw new AppError("Utilizador não encontrado", 404);
    }
    return user;
  },

  async getUserByName(name: string) {
    if (!name) throw new Error("Name required");
    const user = await userRepository.findByName(name);
    if (!user) {
      throw new AppError("Utilizador não encontrado", 404);
    }
    return user;
  },

  async getPublicProfile() {
    const user = await userRepository.findPublicProfile();
    if (!user) {
      throw new AppError("Perfil público não encontrado", 404);
    }
    return {
      name: user.name,
      avatarUrl: user.avatarUrl,
      headline: user.headline,
      bio: user.bio,
      about: user.about,
      availabilityActive: user.availabilityActive,
      availabilityLabel: user.availabilityLabel,
      githubUrl: user.githubUrl,
      linkedinUrl: user.linkedinUrl,
      contactEmail: user.contactEmail ?? user.email,
      phone: user.phone,
      location: user.location,
      cvUrl: user.cvUrl,
      techStack: user.techStack,
    };
  },

  async getPublicCv() {
    const user = await userRepository.findPublicProfile();
    if (!user || (!user.cvPublicId && !user.cvUrl)) {
      throw new AppError("Currículo não encontrado.", 404);
    }

    const safeName = user.name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const filename = `${safeName || "Portfolio"}-CV.pdf`;

    if (user.cvPublicId) {
      const signedUrl = uploadService.getSignedRawDownloadUrl(user.cvPublicId);
      const response = await fetch(signedUrl);

      if (!response.ok) {
        throw new AppError("Não foi possível carregar o currículo PDF.", 502);
      }

      const buffer = Buffer.from(await response.arrayBuffer());
      return { type: "buffer" as const, buffer, filename };
    }

    return { type: "redirect" as const, url: user.cvUrl! };
  },

  async updateUser(id: string, data: UpdateUserDTO) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new AppError("Utilizador não encontrado", 404);
    }

    // If user manually replaced or cleared CV URL while an uploaded CV existed on Cloudinary
    if (
      data.cvUrl !== undefined &&
      data.cvUrl !== user.cvUrl &&
      user.cvPublicId
    ) {
      try {
        await uploadService.remove(user.cvPublicId, "raw");
      } catch {
        // Non-blocking cleanup
      }
      await userRepository.updateCv(user.id, data.cvUrl ?? null, null);
    }

    return userRepository.update(id, data);
  },

  async updateAvatar(id: string, file: MultipartFile) {
    const user = await userRepository.findById(id);

    if (!user) {
      throw new AppError("Utilizador não encontrado.", 404);
    }

    if (user.avatarPublicId) {
      try {
        await uploadService.remove(user.avatarPublicId, "image");
      } catch {
        // Non-blocking cleanup
      }
    }

    const image = await uploadService.upload(file, "portfolio/users");
    return userRepository.updateAvatar(user.id, image.url, image.publicId);
  },

  async removeAvatar(userId: string) {
    const user = await userRepository.findById(userId);

    if (!user) {
      throw new AppError("Utilizador não encontrado.", 404);
    }

    if (user.avatarPublicId) {
      try {
        await uploadService.remove(user.avatarPublicId, "image");
      } catch {
        // Non-blocking cleanup
      }
    }

    return userRepository.updateAvatar(user.id, null, null);
  },

  async updateCv(id: string, file: MultipartFile) {
    const user = await userRepository.findById(id);

    if (!user) {
      throw new AppError("Utilizador não encontrado.", 404);
    }

    if (user.cvPublicId) {
      try {
        await uploadService.remove(user.cvPublicId, "raw");
      } catch {
        // Non-blocking cleanup
      }
    }

    const uploaded = await uploadService.uploadPdf(file, "portfolio/cv");
    return userRepository.updateCv(user.id, uploaded.url, uploaded.publicId);
  },

  async removeCv(userId: string) {
    const user = await userRepository.findById(userId);

    if (!user) {
      throw new AppError("Utilizador não encontrado.", 404);
    }

    if (user.cvPublicId) {
      try {
        await uploadService.remove(user.cvPublicId, "raw");
      } catch {
        // Non-blocking cleanup
      }
    }

    return userRepository.updateCv(user.id, null, null);
  },

  async deleteUser(id: string) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new AppError("Utilizador não encontrado", 404);
    }
    return userRepository.delete(id);
  },
};

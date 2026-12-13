import { MultipartFile } from "@fastify/multipart";
import { v2 as cloudinary } from "cloudinary";
import { AppError } from "../errors/app.error";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const ALLOWED_PDF_TYPES = ["application/pdf"];

export const uploadService = {
  async upload(file: MultipartFile, folder: string) {
    if (!ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
      throw new AppError("Formato de imagem inválido. Use JPEG, PNG ou WebP.", 400);
    }

    return new Promise<{
      publicId: string;
      url: string;
    }>((resolve, reject) => {
      const upload = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: "image",
        },
        (error, result) => {
          if (error || !result) {
            return reject(new AppError("Erro ao enviar imagem.", 500));
          }

          resolve({
            url: result.secure_url,
            publicId: result.public_id,
          });
        },
      );

      file.file.pipe(upload);
    });
  },

  async uploadPdf(file: MultipartFile, folder: string) {
    if (!ALLOWED_PDF_TYPES.includes(file.mimetype)) {
      throw new AppError("Formato inválido. Envie um ficheiro PDF.", 400);
    }

    return new Promise<{
      publicId: string;
      url: string;
    }>((resolve, reject) => {
      const upload = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: "raw",
          format: "pdf",
        },
        (error, result) => {
          if (error || !result) {
            return reject(new AppError("Erro ao enviar currículo PDF.", 500));
          }

          resolve({
            url: result.secure_url,
            publicId: result.public_id,
          });
        },
      );

      file.file.pipe(upload);
    });
  },

  getSignedRawDownloadUrl(publicId: string) {
    return cloudinary.utils.private_download_url(publicId, "", {
      resource_type: "raw",
      type: "upload",
      expires_at: Math.floor(Date.now() / 1000) + 300,
    });
  },

  async remove(publicId: string, resourceType: "image" | "raw" = "image") {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  },
};

import { z } from "zod";

const optionalUrl = z
  .union([z.url(), z.literal(""), z.null()])
  .optional()
  .transform((val) => (val === "" ? null : val));

const optionalEmail = z
  .union([z.email(), z.literal(""), z.null()])
  .optional()
  .transform((val) => (val === "" ? null : val));

const optionalText = z
  .union([z.string(), z.null()])
  .optional()
  .transform((val) => (val === "" ? null : val));

export const createUserSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  passwordHash: z.string().min(8),
  role: z.enum(["ADMIN"]).default("ADMIN"),
  isActive: z.boolean().default(false),
  avatarUrl: z.string().nullable().optional(),
});

export const updateUserSchema = z.object({
  name: z.string().min(2).optional(),
  email: z.email().optional(),
  role: z.enum(["ADMIN"]).optional(),
  isActive: z.boolean().optional(),
  avatarUrl: z.string().nullable().optional(),
  headline: optionalText,
  bio: optionalText,
  about: optionalText,
  availabilityActive: z.boolean().optional(),
  availabilityLabel: optionalText,
  githubUrl: optionalUrl,
  linkedinUrl: optionalUrl,
  contactEmail: optionalEmail,
  phone: optionalText,
  location: optionalText,
  cvUrl: optionalUrl,
  techStack: z.array(z.string().min(1)).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string(),
  newPassword: z.string().min(8),
});

export const userResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  role: z.enum(["ADMIN"]),
  isActive: z.boolean(),
  avatarUrl: z.string().nullable().optional(),
  headline: z.string().nullable().optional(),
  bio: z.string().nullable().optional(),
  about: z.string().nullable().optional(),
  availabilityActive: z.boolean(),
  availabilityLabel: z.string().nullable().optional(),
  githubUrl: z.string().nullable().optional(),
  linkedinUrl: z.string().nullable().optional(),
  contactEmail: z.string().nullable().optional(),
  phone: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  cvUrl: z.string().nullable().optional(),
  techStack: z.array(z.string()),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const publicProfileResponseSchema = z.object({
  name: z.string(),
  avatarUrl: z.string().nullable().optional(),
  headline: z.string().nullable().optional(),
  bio: z.string().nullable().optional(),
  about: z.string().nullable().optional(),
  availabilityActive: z.boolean(),
  availabilityLabel: z.string().nullable().optional(),
  githubUrl: z.string().nullable().optional(),
  linkedinUrl: z.string().nullable().optional(),
  contactEmail: z.string().nullable().optional(),
  phone: z.string().nullable().optional(),
  location: z.string().nullable().optional(),
  cvUrl: z.string().nullable().optional(),
  techStack: z.array(z.string()),
});

export type CreateUserDTO = z.infer<typeof createUserSchema>;
export type UpdateUserDTO = z.infer<typeof updateUserSchema>;
export type ChangePasswordDTO = z.infer<typeof changePasswordSchema>;

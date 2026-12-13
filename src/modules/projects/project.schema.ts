import { z } from "zod";

export const projectStatusEnum = z.enum(["DRAFT", "PUBLISHED"]);

const optionalUrlSchema = z
  .union([z.url(), z.literal(""), z.null()])
  .optional()
  .transform((val) => (val === "" || val === undefined ? null : val));

export const createProjectSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  description: z.string().min(10),

  content: z.string().nullable().optional().default(null),

  gitHubUrl: optionalUrlSchema,
  demoUrl: optionalUrlSchema,

  thumbnail: z.string().nullable().optional(),
  technologies: z.array(z.string()).default([]),

  featured: z.boolean().default(false),
  status: projectStatusEnum.default("PUBLISHED"),
  order: z.number().int().min(0).optional(),
});

export const updateProjectSchema = z.object({
  title: z.string().min(3).optional(),
  slug: z.string().min(3).optional(),
  description: z.string().min(10).optional(),
  content: z.string().nullable().optional(),
  gitHubUrl: z
    .union([z.url(), z.literal(""), z.null()])
    .optional()
    .transform((val) => (val === "" ? null : val)),
  demoUrl: z
    .union([z.url(), z.literal(""), z.null()])
    .optional()
    .transform((val) => (val === "" ? null : val)),
  thumbnail: z.string().nullable().optional(),
  technologies: z.array(z.string()).optional(),
  featured: z.boolean().optional(),
  status: projectStatusEnum.optional(),
  order: z.number().int().min(0).optional(),
});

export const reorderProjectsSchema = z.object({
  orderedIds: z.array(z.uuid()).min(1),
});

export const projectResponseSchema = z.object({
  id: z.uuid(),

  title: z.string(),
  slug: z.string(),
  description: z.string(),

  content: z.string().nullable(),

  gitHubUrl: z.string().nullable(),
  demoUrl: z.string().nullable(),

  thumbnail: z.string().nullable().optional(),
  featured: z.boolean(),
  status: projectStatusEnum,
  order: z.number().int(),

  technologies: z.array(z.string()),

  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CreateProjectDTO = z.infer<typeof createProjectSchema>;
export type UpdateProjectDTO = z.infer<typeof updateProjectSchema>;
export type ReorderProjectsDTO = z.infer<typeof reorderProjectsSchema>;

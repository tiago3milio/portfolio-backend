import { z } from "zod";

const skillItemSchema = z
  .string()
  .trim()
  .min(1, "O nome da tecnologia não pode estar vazio.")
  .max(50, "Cada tecnologia pode ter no máximo 50 caracteres.");

const skillsArraySchema = z
  .array(skillItemSchema)
  .max(40, "Cada categoria pode ter no máximo 40 tecnologias.")
  .transform((items) => {
    const seen = new Set<string>();
    const unique: string[] = [];
    for (const item of items) {
      const key = item.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(item);
      }
    }
    return unique;
  });

export const updateSkillSectionSchema = z.object({
  subtitle: z
    .string()
    .trim()
    .min(5, "O subtítulo deve ter pelo menos 5 caracteres.")
    .max(300, "O subtítulo pode ter no máximo 300 caracteres."),
  footerNote: z
    .string()
    .trim()
    .min(1, "A frase final é obrigatória.")
    .max(200, "A frase final pode ter no máximo 200 caracteres."),
});

export const createSkillCategorySchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "O título da categoria deve ter pelo menos 2 caracteres.")
    .max(80, "O título da categoria pode ter no máximo 80 caracteres."),
  skills: skillsArraySchema.default([]),
});

export const updateSkillCategorySchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(2, "O título da categoria deve ter pelo menos 2 caracteres.")
      .max(80, "O título da categoria pode ter no máximo 80 caracteres.")
      .optional(),
    skills: skillsArraySchema.optional(),
  })
  .refine(
    (data) => data.title !== undefined || data.skills !== undefined,
    "Informe pelo menos o título ou a lista de tecnologias para atualizar.",
  );

export const reorderSkillCategoriesSchema = z.object({
  orderedIds: z.array(z.uuid()).min(1),
});

export const skillCategoryParamsSchema = z.object({
  id: z.uuid(),
});

export const skillCategoryResponseSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  skills: z.array(z.string()),
  order: z.number().int(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const skillSectionResponseSchema = z.object({
  subtitle: z.string(),
  footerNote: z.string(),
  updatedAt: z.date(),
  categories: z.array(skillCategoryResponseSchema),
});

export type UpdateSkillSectionDTO = z.infer<typeof updateSkillSectionSchema>;
export type CreateSkillCategoryDTO = z.infer<typeof createSkillCategorySchema>;
export type UpdateSkillCategoryDTO = z.infer<typeof updateSkillCategorySchema>;
export type ReorderSkillCategoriesDTO = z.infer<
  typeof reorderSkillCategoriesSchema
>;

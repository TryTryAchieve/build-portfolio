"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { skillCategorySchema } from "@/lib/validators";
import { formatZodError } from "@/lib/errors";
import type { ActionResult } from "@/types";

export async function saveSkillCategory(data: unknown): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const parsed = skillCategorySchema.parse(data);
    const { id, ...rest } = parsed;

    if (id) {
      const existing = await prisma.skillCategory.findFirst({
        where: { id, userId: user.id! },
      });
      if (!existing) return { success: false, error: "Not found" };

      await prisma.skillCategory.update({ where: { id }, data: rest });
    } else {
      await prisma.skillCategory.create({
        data: { ...rest, userId: user.id! },
      });
    }

    revalidatePath("/dashboard/skills");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    return formatZodError(error);
  }
}

export async function deleteSkillCategory(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const existing = await prisma.skillCategory.findFirst({
      where: { id, userId: user.id! },
    });
    if (!existing) return { success: false, error: "Not found" };

    await prisma.skillCategory.delete({ where: { id } });
    revalidatePath("/dashboard/skills");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    return formatZodError(error);
  }
}

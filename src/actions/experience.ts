"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { experienceSchema } from "@/lib/validators";
import { formatZodError } from "@/lib/errors";
import type { ActionResult } from "@/types";

export async function saveExperience(data: unknown): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const parsed = experienceSchema.parse(data);
    const { id, ...rest } = parsed;

    if (id) {
      const existing = await prisma.experience.findFirst({
        where: { id, userId: user.id! },
      });
      if (!existing) return { success: false, error: "Not found" };

      await prisma.experience.update({ where: { id }, data: rest });
    } else {
      await prisma.experience.create({
        data: { ...rest, userId: user.id! },
      });
    }

    revalidatePath("/dashboard/experience");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    return formatZodError(error);
  }
}

export async function deleteExperience(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const existing = await prisma.experience.findFirst({
      where: { id, userId: user.id! },
    });
    if (!existing) return { success: false, error: "Not found" };

    await prisma.experience.delete({ where: { id } });
    revalidatePath("/dashboard/experience");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    return formatZodError(error);
  }
}

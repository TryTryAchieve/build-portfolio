"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { projectSchema } from "@/lib/validators";
import { formatZodError } from "@/lib/errors";
import type { ActionResult } from "@/types";

export async function saveProject(data: unknown): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const parsed = projectSchema.parse(data);
    const { id, ...rest } = parsed;

    if (id) {
      const existing = await prisma.project.findFirst({
        where: { id, userId: user.id! },
      });
      if (!existing) return { success: false, error: "Not found" };

      await prisma.project.update({ where: { id }, data: rest });
    } else {
      await prisma.project.create({
        data: { ...rest, userId: user.id! },
      });
    }

    revalidatePath("/dashboard/projects");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    return formatZodError(error);
  }
}

export async function deleteProject(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const existing = await prisma.project.findFirst({
      where: { id, userId: user.id! },
    });
    if (!existing) return { success: false, error: "Not found" };

    await prisma.project.delete({ where: { id } });
    revalidatePath("/dashboard/projects");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    return formatZodError(error);
  }
}

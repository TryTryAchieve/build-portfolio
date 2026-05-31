"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { educationSchema } from "@/lib/validators";
import { formatZodError } from "@/lib/errors";
import type { ActionResult } from "@/types";

export async function saveEducation(data: unknown): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const parsed = educationSchema.parse(data);
    const { id, ...rest } = parsed;

    if (id) {
      const existing = await prisma.education.findFirst({
        where: { id, userId: user.id! },
      });
      if (!existing) return { success: false, error: "Not found" };

      await prisma.education.update({ where: { id }, data: rest });
    } else {
      await prisma.education.create({
        data: { ...rest, userId: user.id! },
      });
    }

    revalidatePath("/dashboard/education");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    return formatZodError(error);
  }
}

export async function deleteEducation(id: string): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const existing = await prisma.education.findFirst({
      where: { id, userId: user.id! },
    });
    if (!existing) return { success: false, error: "Not found" };

    await prisma.education.delete({ where: { id } });
    revalidatePath("/dashboard/education");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    return formatZodError(error);
  }
}

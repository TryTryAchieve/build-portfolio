"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { personalInfoSchema } from "@/lib/validators";
import { formatZodError } from "@/lib/errors";
import type { ActionResult } from "@/types";

export async function saveProfile(data: Record<string, unknown>): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const parsed = personalInfoSchema.parse(data);

    await prisma.personalInfo.upsert({
      where: { userId: user.id },
      create: { ...parsed, userId: user.id! },
      update: parsed,
    });

    revalidatePath("/dashboard/profile");
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    return formatZodError(error);
  }
}

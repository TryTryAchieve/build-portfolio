"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { slugSchema } from "@/lib/validators";
import type { ActionResult } from "@/types";

export async function publishPortfolio(): Promise<ActionResult> {
  try {
    const user = await requireUser();

    const dbUser = await prisma.user.findUnique({
      where: { id: user.id! },
      include: { personalInfo: true },
    });

    if (!dbUser?.personalInfo) {
      return { success: false, error: "Please complete your profile before publishing" };
    }

    if (!dbUser.slug) {
      return { success: false, error: "Please set a portfolio URL slug in settings" };
    }

    await prisma.user.update({
      where: { id: user.id! },
      data: { portfolioStatus: "LIVE" },
    });

    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to publish";
    return { success: false, error: message };
  }
}

export async function unpublishPortfolio(): Promise<ActionResult> {
  try {
    const user = await requireUser();

    await prisma.user.update({
      where: { id: user.id! },
      data: { portfolioStatus: "DRAFT" },
    });

    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to unpublish";
    return { success: false, error: message };
  }
}

export async function updateSlug(newSlug: string): Promise<ActionResult> {
  try {
    const user = await requireUser();
    const validated = slugSchema.parse(newSlug);

    const existing = await prisma.user.findUnique({
      where: { slug: validated },
    });

    if (existing && existing.id !== user.id) {
      return { success: false, error: "This slug is already taken" };
    }

    await prisma.user.update({
      where: { id: user.id! },
      data: { slug: validated },
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/settings");
    return { success: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update slug";
    return { success: false, error: message };
  }
}

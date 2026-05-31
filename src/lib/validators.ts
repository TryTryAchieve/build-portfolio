import { z } from "zod";

export const personalInfoSchema = z.object({
  fullName: z.string().min(1, "Full name is required").max(100),
  title: z.string().min(1, "Title is required").max(200),
  tagline: z.string().max(200).optional().or(z.literal("")),
  summary: z.string().min(1, "Summary is required").max(2000),
  email: z.string().email("Invalid email address"),
  phone: z.string().max(20).optional().or(z.literal("")),
  location: z.string().max(100).optional().or(z.literal("")),
  githubUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  linkedinUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  twitterUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
});

export const experienceSchema = z.object({
  id: z.string().optional(),
  company: z.string().min(1, "Company is required").max(100),
  role: z.string().min(1, "Role is required").max(200),
  description: z.string().min(1, "Description is required").max(5000),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional().or(z.literal("")),
  location: z.string().max(100).optional().or(z.literal("")),
  isCurrent: z.boolean().default(false),
  highlights: z
    .array(
      z.object({
        icon: z.string(),
        title: z.string(),
        description: z.string(),
      })
    )
    .default([]),
  techStack: z.array(z.string()).default([]),
  metrics: z
    .array(
      z.object({
        value: z.string(),
        label: z.string(),
      })
    )
    .default([]),
  quote: z.string().max(500).optional().or(z.literal("")),
  sortOrder: z.number().int().default(0),
});

export const projectSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "Title is required").max(100),
  description: z.string().min(1, "Description is required").max(2000),
  imageUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  dateRange: z.string().min(1, "Date range is required").max(50),
  techStack: z.array(z.string()).default([]),
  liveUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  sourceUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  sortOrder: z.number().int().default(0),
});

export const skillCategorySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, "Category name is required").max(50),
  icon: z.string().min(1, "Icon is required").max(50),
  skills: z
    .array(
      z.object({
        name: z.string().min(1),
        isHighlighted: z.boolean().default(false),
      })
    )
    .min(1, "At least one skill is required"),
  sortOrder: z.number().int().default(0),
});

export const educationSchema = z.object({
  id: z.string().optional(),
  institution: z.string().min(1, "Institution is required").max(200),
  degree: z.string().min(1, "Degree is required").max(100),
  field: z.string().min(1, "Field is required").max(100),
  gpa: z.string().max(20).optional().or(z.literal("")),
  graduationYear: z.string().min(1, "Graduation year is required").max(4),
  sortOrder: z.number().int().default(0),
});

export const slugSchema = z
  .string()
  .min(3, "Slug must be at least 3 characters")
  .max(50, "Slug must be at most 50 characters")
  .regex(
    /^[a-z0-9][a-z0-9-]*[a-z0-9]$/,
    "Slug must contain only lowercase letters, numbers, and hyphens"
  );

export type PersonalInfoInput = z.infer<typeof personalInfoSchema>;
export type ExperienceInput = z.infer<typeof experienceSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type SkillCategoryInput = z.infer<typeof skillCategorySchema>;
export type EducationInput = z.infer<typeof educationSchema>;

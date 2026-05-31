"use client";

import { useState } from "react";
import { saveProfile } from "@/actions/profile";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { toast } from "@/components/ui/Toast";
import type { PersonalInfo, FieldErrors } from "@/types";

interface ProfileFormProps {
  initialData: PersonalInfo | null;
}

export default function ProfileForm({ initialData }: ProfileFormProps) {
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const [form, setForm] = useState({
    fullName: initialData?.fullName ?? "",
    title: initialData?.title ?? "",
    tagline: initialData?.tagline ?? "",
    summary: initialData?.summary ?? "",
    email: initialData?.email ?? "",
    phone: initialData?.phone ?? "",
    location: initialData?.location ?? "",
    githubUrl: initialData?.githubUrl ?? "",
    linkedinUrl: initialData?.linkedinUrl ?? "",
    twitterUrl: initialData?.twitterUrl ?? "",
  });

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setFieldErrors({});

    const result = await saveProfile(form);

    setLoading(false);
    if (result.success) {
      toast("success", "Profile saved successfully");
    } else {
      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
      }
      toast("error", result.error ?? "Failed to save profile");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <fieldset className="space-y-4">
        <legend className="font-mono text-xs uppercase tracking-[0.15em] text-on-surface-variant mb-4 flex items-center gap-3">
          <span className="material-symbols-outlined text-[16px]">person</span>
          Identity
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder="Sushant Singh Bharti"
            error={fieldErrors.fullName}
            required
          />
          <Input
            label="Title / Headline"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="Full Stack Engineer & Cloud Architect"
            error={fieldErrors.title}
            required
          />
        </div>
        <Input
          label="Tagline"
          value={form.tagline}
          onChange={(e) => update("tagline", e.target.value)}
          placeholder="FULL STACK ENGINEER • CLOUD ARCHITECT"
          error={fieldErrors.tagline}
        />
        <Textarea
          label="Summary"
          value={form.summary}
          onChange={(e) => update("summary", e.target.value)}
          placeholder="A brief summary of your professional background and what you specialize in..."
          error={fieldErrors.summary}
          required
        />
      </fieldset>

      <fieldset className="space-y-4 pt-4 border-t border-white/5">
        <legend className="font-mono text-xs uppercase tracking-[0.15em] text-on-surface-variant mb-4 flex items-center gap-3">
          <span className="material-symbols-outlined text-[16px]">contact_mail</span>
          Contact
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="sushant@example.com"
            error={fieldErrors.email}
            required
          />
          <Input
            label="Phone"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+1 234 567 8900"
            error={fieldErrors.phone}
          />
        </div>
        <Input
          label="Location"
          value={form.location}
          onChange={(e) => update("location", e.target.value)}
          placeholder="Bangalore, India"
          error={fieldErrors.location}
        />
      </fieldset>

      <fieldset className="space-y-4 pt-4 border-t border-white/5">
        <legend className="font-mono text-xs uppercase tracking-[0.15em] text-on-surface-variant mb-4 flex items-center gap-3">
          <span className="material-symbols-outlined text-[16px]">link</span>
          Social Links
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="GitHub URL"
            value={form.githubUrl}
            onChange={(e) => update("githubUrl", e.target.value)}
            placeholder="https://github.com/sushantbharti"
            error={fieldErrors.githubUrl}
          />
          <Input
            label="LinkedIn URL"
            value={form.linkedinUrl}
            onChange={(e) => update("linkedinUrl", e.target.value)}
            placeholder="https://linkedin.com/in/sushantbharti"
            error={fieldErrors.linkedinUrl}
          />
          <Input
            label="Twitter URL"
            value={form.twitterUrl}
            onChange={(e) => update("twitterUrl", e.target.value)}
            placeholder="https://twitter.com/sushantbharti"
            error={fieldErrors.twitterUrl}
          />
        </div>
      </fieldset>

      {Object.keys(fieldErrors).length > 0 && (
        <div className="p-3 bg-error/5 border border-error/20 text-error text-xs font-mono">
          Please fix the highlighted fields above before saving.
        </div>
      )}

      <div className="pt-4 flex justify-end">
        <Button type="submit" loading={loading}>
          Save Profile
        </Button>
      </div>
    </form>
  );
}

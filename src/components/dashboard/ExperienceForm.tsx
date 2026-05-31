"use client";

import { useState } from "react";
import { saveExperience, deleteExperience } from "@/actions/experience";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { toast } from "@/components/ui/Toast";
import type { Experience, FieldErrors } from "@/types";

interface ExperienceFormProps {
  experiences: Experience[];
}

interface FormState {
  id?: string;
  company: string;
  role: string;
  description: string;
  startDate: string;
  endDate: string;
  location: string;
  isCurrent: boolean;
  techStackStr: string;
  quote: string;
}

const emptyForm: FormState = {
  company: "",
  role: "",
  description: "",
  startDate: "",
  endDate: "",
  location: "",
  isCurrent: false,
  techStackStr: "",
  quote: "",
};

export default function ExperienceForm({ experiences }: ExperienceFormProps) {
  const [editing, setEditing] = useState<FormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ id: string; name: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function openEdit(exp: Experience) {
    setFieldErrors({});
    setEditing({
      id: exp.id,
      company: exp.company,
      role: exp.role,
      description: exp.description,
      startDate: exp.startDate,
      endDate: exp.endDate ?? "",
      location: exp.location ?? "",
      isCurrent: exp.isCurrent,
      techStackStr: (exp.techStack as unknown as string[]).join(", "),
      quote: exp.quote ?? "",
    });
  }

  function clearFieldError(field: string) {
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
    if (!editing) return;
    setSaving(true);
    setFieldErrors({});

    const result = await saveExperience({
      id: editing.id,
      company: editing.company,
      role: editing.role,
      description: editing.description,
      startDate: editing.startDate,
      endDate: editing.endDate || undefined,
      location: editing.location || undefined,
      isCurrent: editing.isCurrent,
      techStack: editing.techStackStr
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      highlights: [],
      metrics: [],
      quote: editing.quote || undefined,
    });

    setSaving(false);
    if (result.success) {
      toast("success", editing.id ? "Experience updated" : "Experience added");
      setEditing(null);
    } else {
      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
      toast("error", result.error ?? "Failed to save");
    }
  }

  async function handleDeleteConfirmed() {
    if (!confirmDelete) return;
    setDeletingId(confirmDelete.id);
    const result = await deleteExperience(confirmDelete.id);
    setDeletingId(null);
    setConfirmDelete(null);
    if (result.success) toast("success", "Experience deleted");
    else toast("error", result.error ?? "Failed to delete");
  }

  return (
    <div className="space-y-6">
      {experiences.map((exp) => (
        <Card key={exp.id} className="flex flex-col md:flex-row justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-lg text-primary font-semibold">
              {exp.company}
            </h3>
            <p className="text-sm text-on-surface-variant">{exp.role}</p>
            <p className="text-xs font-mono text-outline mt-1">
              {exp.startDate} — {exp.isCurrent ? "Present" : exp.endDate}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <Button variant="secondary" size="sm" onClick={() => openEdit(exp)}>
              Edit
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setConfirmDelete({ id: exp.id, name: exp.company })}
              loading={deletingId === exp.id}
            >
              Delete
            </Button>
          </div>
        </Card>
      ))}

      {editing ? (
        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Company"
                value={editing.company}
                onChange={(e) => { setEditing({ ...editing, company: e.target.value }); clearFieldError("company"); }}
                error={fieldErrors.company}
                required
              />
              <Input
                label="Role"
                value={editing.role}
                onChange={(e) => { setEditing({ ...editing, role: e.target.value }); clearFieldError("role"); }}
                error={fieldErrors.role}
                required
              />
            </div>
            <Textarea
              label="Description"
              value={editing.description}
              onChange={(e) => { setEditing({ ...editing, description: e.target.value }); clearFieldError("description"); }}
              error={fieldErrors.description}
              required
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Start Date"
                value={editing.startDate}
                onChange={(e) => { setEditing({ ...editing, startDate: e.target.value }); clearFieldError("startDate"); }}
                placeholder="AUG 2024"
                error={fieldErrors.startDate}
                required
              />
              <Input
                label="End Date"
                value={editing.endDate}
                onChange={(e) => { setEditing({ ...editing, endDate: e.target.value }); clearFieldError("endDate"); }}
                placeholder="PRESENT"
                disabled={editing.isCurrent}
              />
              <Input
                label="Location"
                value={editing.location}
                onChange={(e) => { setEditing({ ...editing, location: e.target.value }); clearFieldError("location"); }}
                placeholder="Bangalore, India"
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-on-surface-variant cursor-pointer">
              <input
                type="checkbox"
                checked={editing.isCurrent}
                onChange={(e) =>
                  setEditing({ ...editing, isCurrent: e.target.checked, endDate: "" })
                }
                className="accent-primary"
              />
              Current position
            </label>
            <Input
              label="Tech Stack (comma separated)"
              value={editing.techStackStr}
              onChange={(e) => setEditing({ ...editing, techStackStr: e.target.value })}
              placeholder="React, Node.js, AWS, Docker"
            />
            <Textarea
              label="Quote (optional)"
              value={editing.quote}
              onChange={(e) => setEditing({ ...editing, quote: e.target.value })}
              placeholder="A notable achievement or quote..."
            />
            <div className="flex gap-3 pt-2">
              <Button type="submit" loading={saving}>
                {editing.id ? "Update" : "Add"} Experience
              </Button>
              <Button type="button" variant="ghost" onClick={() => { setEditing(null); setFieldErrors({}); }}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      ) : (
        <Button variant="secondary" onClick={() => { setEditing({ ...emptyForm }); setFieldErrors({}); }}>
          + Add Experience
        </Button>
      )}

      <ConfirmDialog
        open={!!confirmDelete}
        title="Delete Experience"
        message={`Are you sure you want to delete "${confirmDelete?.name}"? This cannot be undone.`}
        loading={!!deletingId}
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}

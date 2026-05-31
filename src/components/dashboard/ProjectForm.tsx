"use client";

import { useState } from "react";
import { saveProject, deleteProject } from "@/actions/projects";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { toast } from "@/components/ui/Toast";
import type { Project, FieldErrors } from "@/types";

interface ProjectFormProps {
  projects: Project[];
}

interface FormState {
  id?: string;
  title: string;
  description: string;
  imageUrl: string;
  dateRange: string;
  techStackStr: string;
  liveUrl: string;
  sourceUrl: string;
}

const emptyForm: FormState = {
  title: "",
  description: "",
  imageUrl: "",
  dateRange: "",
  techStackStr: "",
  liveUrl: "",
  sourceUrl: "",
};

export default function ProjectForm({ projects }: ProjectFormProps) {
  const [editing, setEditing] = useState<FormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ id: string; name: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function openEdit(proj: Project) {
    setFieldErrors({});
    setEditing({
      id: proj.id,
      title: proj.title,
      description: proj.description,
      imageUrl: proj.imageUrl ?? "",
      dateRange: proj.dateRange,
      techStackStr: (proj.techStack as unknown as string[]).join(", "),
      liveUrl: proj.liveUrl ?? "",
      sourceUrl: proj.sourceUrl ?? "",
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

    const result = await saveProject({
      id: editing.id,
      title: editing.title,
      description: editing.description,
      imageUrl: editing.imageUrl || undefined,
      dateRange: editing.dateRange,
      techStack: editing.techStackStr
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      liveUrl: editing.liveUrl || undefined,
      sourceUrl: editing.sourceUrl || undefined,
    });

    setSaving(false);
    if (result.success) {
      toast("success", editing.id ? "Project updated" : "Project added");
      setEditing(null);
    } else {
      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
      toast("error", result.error ?? "Failed to save");
    }
  }

  async function handleDeleteConfirmed() {
    if (!confirmDelete) return;
    setDeletingId(confirmDelete.id);
    const result = await deleteProject(confirmDelete.id);
    setDeletingId(null);
    setConfirmDelete(null);
    if (result.success) toast("success", "Project deleted");
    else toast("error", result.error ?? "Failed to delete");
  }

  return (
    <div className="space-y-6">
      {projects.map((proj) => (
        <Card key={proj.id} className="flex flex-col md:flex-row justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-lg text-primary font-semibold">
              {proj.title}
            </h3>
            <p className="text-sm text-on-surface-variant line-clamp-2">
              {proj.description}
            </p>
            <p className="text-xs font-mono text-outline mt-1">{proj.dateRange}</p>
          </div>
          <div className="flex gap-2 shrink-0">
            <Button variant="secondary" size="sm" onClick={() => openEdit(proj)}>
              Edit
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setConfirmDelete({ id: proj.id, name: proj.title })}
              loading={deletingId === proj.id}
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
                label="Title"
                value={editing.title}
                onChange={(e) => { setEditing({ ...editing, title: e.target.value }); clearFieldError("title"); }}
                error={fieldErrors.title}
                required
              />
              <Input
                label="Date Range"
                value={editing.dateRange}
                onChange={(e) => { setEditing({ ...editing, dateRange: e.target.value }); clearFieldError("dateRange"); }}
                placeholder="2021 — 2023"
                error={fieldErrors.dateRange}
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
            <Input
              label="Image URL"
              value={editing.imageUrl}
              onChange={(e) => { setEditing({ ...editing, imageUrl: e.target.value }); clearFieldError("imageUrl"); }}
              placeholder="https://example.com/project-image.png"
              error={fieldErrors.imageUrl}
            />
            <Input
              label="Tech Stack (comma separated)"
              value={editing.techStackStr}
              onChange={(e) => setEditing({ ...editing, techStackStr: e.target.value })}
              placeholder="Python, TensorFlow, Docker"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Live URL"
                value={editing.liveUrl}
                onChange={(e) => { setEditing({ ...editing, liveUrl: e.target.value }); clearFieldError("liveUrl"); }}
                placeholder="https://myproject.com"
                error={fieldErrors.liveUrl}
              />
              <Input
                label="Source URL"
                value={editing.sourceUrl}
                onChange={(e) => { setEditing({ ...editing, sourceUrl: e.target.value }); clearFieldError("sourceUrl"); }}
                placeholder="https://github.com/sushantbharti/project"
                error={fieldErrors.sourceUrl}
              />
            </div>
            <div className="flex gap-3 pt-2">
              <Button type="submit" loading={saving}>
                {editing.id ? "Update" : "Add"} Project
              </Button>
              <Button type="button" variant="ghost" onClick={() => { setEditing(null); setFieldErrors({}); }}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      ) : (
        <Button variant="secondary" onClick={() => { setEditing({ ...emptyForm }); setFieldErrors({}); }}>
          + Add Project
        </Button>
      )}

      <ConfirmDialog
        open={!!confirmDelete}
        title="Delete Project"
        message={`Are you sure you want to delete "${confirmDelete?.name}"? This cannot be undone.`}
        loading={!!deletingId}
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}

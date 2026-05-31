"use client";

import { useState } from "react";
import { saveEducation, deleteEducation } from "@/actions/education";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { toast } from "@/components/ui/Toast";
import type { Education, FieldErrors } from "@/types";

interface EducationFormProps {
  educations: Education[];
}

interface FormState {
  id?: string;
  institution: string;
  degree: string;
  field: string;
  gpa: string;
  graduationYear: string;
}

const emptyForm: FormState = {
  institution: "",
  degree: "",
  field: "",
  gpa: "",
  graduationYear: "",
};

export default function EducationForm({ educations }: EducationFormProps) {
  const [editing, setEditing] = useState<FormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ id: string; name: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function openEdit(edu: Education) {
    setFieldErrors({});
    setEditing({
      id: edu.id,
      institution: edu.institution,
      degree: edu.degree,
      field: edu.field,
      gpa: edu.gpa ?? "",
      graduationYear: edu.graduationYear,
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

    const result = await saveEducation({
      id: editing.id,
      institution: editing.institution,
      degree: editing.degree,
      field: editing.field,
      gpa: editing.gpa || undefined,
      graduationYear: editing.graduationYear,
    });

    setSaving(false);
    if (result.success) {
      toast("success", editing.id ? "Education updated" : "Education added");
      setEditing(null);
    } else {
      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
      toast("error", result.error ?? "Failed to save");
    }
  }

  async function handleDeleteConfirmed() {
    if (!confirmDelete) return;
    setDeletingId(confirmDelete.id);
    const result = await deleteEducation(confirmDelete.id);
    setDeletingId(null);
    setConfirmDelete(null);
    if (result.success) toast("success", "Education deleted");
    else toast("error", result.error ?? "Failed to delete");
  }

  return (
    <div className="space-y-6">
      {educations.map((edu) => (
        <Card key={edu.id} className="flex flex-col md:flex-row justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-lg text-primary font-semibold">
              {edu.institution}
            </h3>
            <p className="text-sm text-on-surface-variant">
              {edu.degree} in {edu.field}
            </p>
            <p className="text-xs font-mono text-outline mt-1">
              Class of {edu.graduationYear}
              {edu.gpa && ` • GPA: ${edu.gpa}`}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <Button variant="secondary" size="sm" onClick={() => openEdit(edu)}>
              Edit
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setConfirmDelete({ id: edu.id, name: edu.institution })}
              loading={deletingId === edu.id}
            >
              Delete
            </Button>
          </div>
        </Card>
      ))}

      {editing ? (
        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Institution"
              value={editing.institution}
              onChange={(e) => { setEditing({ ...editing, institution: e.target.value }); clearFieldError("institution"); }}
              placeholder="Indian Institute of Technology"
              error={fieldErrors.institution}
              required
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Degree"
                value={editing.degree}
                onChange={(e) => { setEditing({ ...editing, degree: e.target.value }); clearFieldError("degree"); }}
                placeholder="B.Tech"
                error={fieldErrors.degree}
                required
              />
              <Input
                label="Field of Study"
                value={editing.field}
                onChange={(e) => { setEditing({ ...editing, field: e.target.value }); clearFieldError("field"); }}
                placeholder="Computer Engineering"
                error={fieldErrors.field}
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="GPA (optional)"
                value={editing.gpa}
                onChange={(e) => setEditing({ ...editing, gpa: e.target.value })}
                placeholder="7.90 / 10.0"
              />
              <Input
                label="Graduation Year"
                value={editing.graduationYear}
                onChange={(e) => { setEditing({ ...editing, graduationYear: e.target.value }); clearFieldError("graduationYear"); }}
                placeholder="2024"
                error={fieldErrors.graduationYear}
                required
              />
            </div>
            <div className="flex gap-3 pt-2">
              <Button type="submit" loading={saving}>
                {editing.id ? "Update" : "Add"} Education
              </Button>
              <Button type="button" variant="ghost" onClick={() => { setEditing(null); setFieldErrors({}); }}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      ) : (
        <Button variant="secondary" onClick={() => { setEditing({ ...emptyForm }); setFieldErrors({}); }}>
          + Add Education
        </Button>
      )}

      <ConfirmDialog
        open={!!confirmDelete}
        title="Delete Education"
        message={`Are you sure you want to delete "${confirmDelete?.name}"? This cannot be undone.`}
        loading={!!deletingId}
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}

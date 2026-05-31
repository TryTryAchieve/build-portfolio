"use client";

import { useState } from "react";
import { saveSkillCategory, deleteSkillCategory } from "@/actions/skills";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { toast } from "@/components/ui/Toast";
import type { SkillCategory, Skill, FieldErrors } from "@/types";

interface SkillsFormProps {
  categories: SkillCategory[];
}

interface FormState {
  id?: string;
  name: string;
  icon: string;
  skills: Skill[];
  newSkillName: string;
}

const emptyForm: FormState = {
  name: "",
  icon: "code",
  skills: [],
  newSkillName: "",
};

export default function SkillsForm({ categories }: SkillsFormProps) {
  const [editing, setEditing] = useState<FormState | null>(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ id: string; name: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function openEdit(cat: SkillCategory) {
    setFieldErrors({});
    setEditing({
      id: cat.id,
      name: cat.name,
      icon: cat.icon,
      skills: cat.skills as unknown as Skill[],
      newSkillName: "",
    });
  }

  function addSkill() {
    if (!editing || !editing.newSkillName.trim()) return;
    setEditing({
      ...editing,
      skills: [...editing.skills, { name: editing.newSkillName.trim(), isHighlighted: false }],
      newSkillName: "",
    });
    if (fieldErrors.skills) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.skills;
        return next;
      });
    }
  }

  function removeSkill(index: number) {
    if (!editing) return;
    setEditing({
      ...editing,
      skills: editing.skills.filter((_, i) => i !== index),
    });
  }

  function toggleHighlight(index: number) {
    if (!editing) return;
    const skills = [...editing.skills];
    skills[index] = { ...skills[index], isHighlighted: !skills[index].isHighlighted };
    setEditing({ ...editing, skills });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setFieldErrors({});

    const result = await saveSkillCategory({
      id: editing.id,
      name: editing.name,
      icon: editing.icon,
      skills: editing.skills,
    });

    setSaving(false);
    if (result.success) {
      toast("success", editing.id ? "Category updated" : "Category added");
      setEditing(null);
    } else {
      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
      toast("error", result.error ?? "Failed to save");
    }
  }

  async function handleDeleteConfirmed() {
    if (!confirmDelete) return;
    setDeletingId(confirmDelete.id);
    const result = await deleteSkillCategory(confirmDelete.id);
    setDeletingId(null);
    setConfirmDelete(null);
    if (result.success) toast("success", "Category deleted");
    else toast("error", result.error ?? "Failed to delete");
  }

  return (
    <div className="space-y-6">
      {categories.map((cat) => (
        <Card key={cat.id} className="flex flex-col md:flex-row justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-[20px]">
                {cat.icon}
              </span>
              <h3 className="font-display text-lg text-primary font-semibold">
                {cat.name}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(cat.skills as unknown as Skill[]).map((skill, i) => (
                <span
                  key={i}
                  className={`px-2 py-0.5 text-xs font-mono border border-white/10 ${
                    skill.isHighlighted ? "text-primary" : "text-on-surface-variant"
                  }`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <Button variant="secondary" size="sm" onClick={() => openEdit(cat)}>
              Edit
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setConfirmDelete({ id: cat.id, name: cat.name })}
              loading={deletingId === cat.id}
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
                label="Category Name"
                value={editing.name}
                onChange={(e) => { setEditing({ ...editing, name: e.target.value }); if (fieldErrors.name) setFieldErrors((p) => { const n = {...p}; delete n.name; return n; }); }}
                placeholder="AI / Agents"
                error={fieldErrors.name}
                required
              />
              <Input
                label="Material Icon Name"
                value={editing.icon}
                onChange={(e) => { setEditing({ ...editing, icon: e.target.value }); if (fieldErrors.icon) setFieldErrors((p) => { const n = {...p}; delete n.icon; return n; }); }}
                placeholder="psychology"
                error={fieldErrors.icon}
                required
              />
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-on-surface-variant mb-2">
                Skills
              </p>
              {fieldErrors.skills && (
                <p className="text-error text-xs font-mono mb-2">{fieldErrors.skills}</p>
              )}
              <div className="flex flex-wrap gap-2 mb-3">
                {editing.skills.map((skill, i) => (
                  <span
                    key={i}
                    className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-mono border cursor-pointer ${
                      skill.isHighlighted
                        ? "border-primary text-primary"
                        : "border-white/10 text-on-surface-variant"
                    }`}
                  >
                    <button type="button" onClick={() => toggleHighlight(i)} title="Toggle highlight">
                      {skill.name}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSkill(i)}
                      className="text-error hover:text-error/80 ml-1"
                    >
                      x
                    </button>
                  </span>
                ))}
                {editing.skills.length === 0 && (
                  <p className="text-xs text-outline italic">No skills added yet</p>
                )}
              </div>
              <div className="flex gap-2">
                <Input
                  label=""
                  value={editing.newSkillName}
                  onChange={(e) => setEditing({ ...editing, newSkillName: e.target.value })}
                  placeholder="Add skill..."
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                />
                <Button type="button" variant="secondary" size="sm" onClick={addSkill}>
                  Add
                </Button>
              </div>
              <p className="text-xs text-outline mt-1">
                Click a skill name to toggle highlight. Highlighted skills appear emphasized.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <Button type="submit" loading={saving}>
                {editing.id ? "Update" : "Add"} Category
              </Button>
              <Button type="button" variant="ghost" onClick={() => { setEditing(null); setFieldErrors({}); }}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      ) : (
        <Button variant="secondary" onClick={() => { setEditing({ ...emptyForm }); setFieldErrors({}); }}>
          + Add Skill Category
        </Button>
      )}

      <ConfirmDialog
        open={!!confirmDelete}
        title="Delete Skill Category"
        message={`Are you sure you want to delete "${confirmDelete?.name}" and all its skills? This cannot be undone.`}
        loading={!!deletingId}
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}

"use client";

import { demoTeachers } from "@/lib/demo-data";
import { useState } from "react";
import { Button } from "@/components/Button";

const TEACHER_ID = "t1";

export default function TeacherProfilePage() {
  const teacher = demoTeachers.find((t) => t.id === TEACHER_ID)!;
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState(teacher.bio ?? "");
  const [picture, setPicture] = useState<string>(teacher.picture ?? "");
  const [fileInputRef, setFileInputRef] = useState<HTMLInputElement | null>(null);

  function handleSave() {
    // In a real app, this would update the teacher profile in the backend
    setEditing(false);
  }

  return (
    <div className="max-w-lg">
      <h1 className="font-display font-semibold text-2xl mb-6">My profile</h1>

      <div className="text-center mb-6">
        <div className="relative w-24 h-24 mx-auto overflow-hidden rounded-full border-2 border-marigold mb-3">
          {picture ? (
            <img src={picture} alt="Teacher profile picture" className="w-full h-full object-cover" />
          ) : (
            <div className="flex items-center justify-center w-full h-full bg-bridgewater text-mist font-semibold font-display text-lg">
              {teacher.name.split(" ").map((n) => n[0]).join("")}
            </div>
          )}
        </div>
        {editing ? (
          <>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={setFileInputRef}
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  setPicture(URL.createObjectURL(e.target.files[0]));
                }
              }}
            />
          </>
        ) : null}
        <button
          onClick={() => fileInputRef?.click()}
          disabled={!editing}
          className={`text-sm ${editing ? "text-marigold underline" : "text-marigold/60 underline"} cursor-pointer mt-2 ${!editing ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {editing ? "Change picture" : "Edit picture"}
        </button>
      </div>

      <div className="glass-panel p-5 rounded-lg mb-6">
        <h3 className="font-display font-medium text-sm mb-2">Biography</h3>
        {editing ? (
          <>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              className="w-full h-32 border border-ink/20 dark:border-mist/20 rounded-md p-3 resize-none focus:outline-none focus:ring-2 focus:ring-marigold"
              placeholder="Tell us about yourself..."
            />
            <div className="flex justify-end mt-3">
              <Button type="button" size="sm" onClick={handleSave}>Save</Button>
              <Button type="button" size="sm" variant="secondary" onClick={() => setEditing(false)}>Cancel</Button>
            </div>
          </>
        ) : (
          <>
            <p className="text-sm text-ink/60 dark:text-mist/60 line-clamp-4">{bio || "No biography yet. Add one to introduce yourself!"}</p>
            <button onClick={() => setEditing(true)} className="text-sm text-marigold underline cursor-pointer mt-2">Edit biography</button>
          </>
        )}
      </div>

      <div className="glass-panel p-5 space-y-3">
        <p className="font-medium text-sm">{teacher.name}</p>
        <p className="text-xs text-ink/60 dark:text-mist/60">{teacher.subject}</p>
        <p className="text-xs text-ink/50 dark:text-mist/50">{teacher.qualification}</p>
        <p className="text-xs text-ink/50 dark:text-mist/50">{teacher.sectionsTeaching.join(", ")}</p>
      </div>

      <p className="text-xs text-ink/50 dark:text-mist/50 mt-4">
        Profile data loaded from demo records. Changes are saved locally in demo mode.
      </p>
    </div>
  );
}
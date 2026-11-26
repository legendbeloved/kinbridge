"use client";

import { useState } from "react";

type FileDropZoneProps = {
  onDrop: (files: File[]) => void;
  accept?: string;
  className?: string;
};

export function FileDropZone({ onDrop, accept = "image/*,application/pdf", className }: FileDropZoneProps) {
  const [hover, setHover] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setHover(false);
    const files = Array.from(e.dataTransfer?.files ?? []);
    if (files.length > 0) {
      onDrop(files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setHover(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setHover(false);
  };

  return (
    <div
      className={`border-2 rounded-lg cursor-pointer transition-colors ${
        hover
          ? "border-bridgewater bg-bridgewater/10"
          : "border-bridgewater/20 dark:border-mist/20"
      } ${className ?? ""}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <label
        className={`h-28 flex flex-col items-center justify-center gap-2 text-sm cursor-pointer ${
          hover ? "text-bridgewater" : "text-ink/50 dark:text-mist/50"
        }`}
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
          />
        </svg>
        <span>{hover ? "Release to upload" : "Drag files here, or click to browse"}</span>
        <input
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            if (e.target.files) {
              onDrop(Array.from(e.target.files));
            }
          }}
        />
      </label>
    </div>
  );
}

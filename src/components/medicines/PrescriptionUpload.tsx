"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Camera, FileText, Trash2, TriangleAlert } from "lucide-react";

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/heic", "application/pdf"];

/**
 * Prescription photo / PDF picker with a local preview. The file never leaves
 * the browser in this build — it is only previewed via an object URL.
 * On phones the picker offers both the camera and the photo library.
 */
export function PrescriptionUpload({ onChange }: { onChange: (file: File | null) => void }) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Release the preview URL when it changes or the component unmounts.
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const pick = (f: File | undefined) => {
    setError("");
    if (!f) return;
    if (!ACCEPTED.includes(f.type)) {
      setError("Please choose a photo (JPG, PNG, WEBP, HEIC) or a PDF.");
      return;
    }
    if (f.size > MAX_BYTES) {
      setError("File is larger than 5 MB. Please choose a smaller photo.");
      return;
    }
    setFile(f);
    setPreview(f.type.startsWith("image/") && f.type !== "image/heic" ? URL.createObjectURL(f) : null);
    onChange(f);
  };

  const clear = () => {
    setFile(null);
    setPreview(null);
    onChange(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div>
      <p className="text-sm font-semibold text-navy-950">
        Prescription photo <span className="font-normal text-muted">(optional)</span>
      </p>
      {file ? (
        <div className="mt-1.5 flex items-center gap-3 rounded-xl border border-tint-300 bg-tint-50 p-3">
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element -- local object-URL preview, not an optimisable asset
            <img src={preview} alt="Selected prescription preview" className="h-16 w-16 shrink-0 rounded-lg object-cover ring-1 ring-line" />
          ) : (
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-white text-navy-700 ring-1 ring-line">
              <FileText className="h-7 w-7" aria-hidden="true" />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-navy-950">{file.name}</p>
            <p className="text-xs text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB · stays on this device</p>
          </div>
          <button
            type="button"
            onClick={clear}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-red-700 hover:bg-red-50"
            aria-label="Remove prescription file"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <label
          htmlFor={id}
          className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-tint-300 bg-white p-4 transition-colors hover:border-navy-600 hover:bg-tint-50 has-[:focus-visible]:border-navy-600"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tint-200 text-navy-900">
            <Camera className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-[15px] font-semibold text-navy-950">Take a photo or choose a file</span>
            <span className="block text-xs text-muted">JPG, PNG or PDF · up to 5 MB</span>
          </span>
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept="image/*,application/pdf"
            className="sr-only"
            onChange={(e) => pick(e.target.files?.[0])}
          />
        </label>
      )}
      {error && (
        <p role="alert" className="mt-1.5 flex items-center gap-1 text-[13px] text-red-700">
          <TriangleAlert className="h-3.5 w-3.5" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

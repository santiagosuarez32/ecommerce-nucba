"use client";

import { useState } from "react";

export default function ImageUpload({
  value,
  onChange,
}: {
  value?: string | null;
  onChange: (url: string) => void;
}) {
  const [preview, setPreview] = useState<string | null>(value ?? null);
  const [loading, setLoading] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("El archivo debe ser una imagen");
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      alert("Máximo 3MB");
      return;
    }

    setLoading(true);

    const form = new FormData();
    form.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: form,
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Error al subir imagen");
      setLoading(false);
      return;
    }

    setPreview(data.url);
    onChange(data.url); 
    setLoading(false);
  }

  return (
    <div>
      <label className="block text-sm font-medium mb-1">Imagen</label>

      <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 px-4 py-6 cursor-pointer hover:border-amber-400 transition">
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />

        <span className="text-xs text-slate-600">
          {loading
            ? "Subiendo imagen…"
            : (
              <>
                Arrastrá una imagen o{" "}
                <span className="underline">explorá archivos</span>
              </>
            )}
        </span>
        <span className="text-[10px] text-slate-500">
          PNG / JPG · máx. 3MB
        </span>
      </label>

      {preview && (
        <img
          src={preview}
          alt="preview"
          className="mt-3 h-28 w-40 object-cover rounded-xl border"
        />
      )}
    </div>
  );
}

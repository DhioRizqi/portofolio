"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, Save, Loader2, Star, UploadCloud, X } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/types";

interface ProjectFormProps {
  project?: Project;
}

export function ProjectForm({ project }: ProjectFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const isEdit = !!project;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: project?.title ?? "",
    description: project?.description ?? "",
    tech_stack: project?.tech_stack?.join(", ") ?? "",
    image_url: project?.image_url ?? "",
    live_url: project?.live_url ?? "",
    github_url: project?.github_url ?? "",
    featured: project?.featured ?? false,
    sort_order: project?.sort_order ?? 0,
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(project?.image_url ?? null);
  const [uploadStatus, setUploadStatus] = useState("");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setForm({ ...form, image_url: "" });
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setForm({ ...form, image_url: "" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    let uploadedImageUrl = form.image_url;

    if (imageFile) {
      setUploadStatus("Uploading image...");
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `projects/${fileName}`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('portfolio-images')
        .upload(filePath, imageFile);

      if (uploadError) {
        setError(`Gagal mengupload gambar: ${uploadError.message}. Pastikan bucket 'portfolio-images' sudah ada dan berstatus Public di Supabase Storage.`);
        setLoading(false);
        setUploadStatus("");
        return;
      }

      const { data: publicUrlData } = supabase.storage
        .from('portfolio-images')
        .getPublicUrl(filePath);

      uploadedImageUrl = publicUrlData.publicUrl;
      setUploadStatus("");
    }

    const payload = {
      title: form.title,
      description: form.description || null,
      tech_stack: form.tech_stack
        ? form.tech_stack.split(",").map((s) => s.trim()).filter(Boolean)
        : null,
      image_url: uploadedImageUrl || null,
      live_url: form.live_url || null,
      github_url: form.github_url || null,
      featured: form.featured,
      sort_order: 0,
    };

    let err;
    if (isEdit) {
      ({ error: err } = await supabase
        .from("projects")
        .update(payload)
        .eq("id", project.id));
    } else {
      ({ error: err } = await supabase.from("projects").insert(payload));
    }

    if (err) {
      setError(err.message);
      setLoading(false);
    } else {
      router.push("/admin/projects");
      router.refresh();
    }
  };

  const inputClass =
    "w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-400 transition-all bg-white";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <p className="text-sm text-red-500 bg-red-50 border border-red-100 px-4 py-3 rounded-xl">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Title */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Project Title <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. E-Commerce Platform"
            className={inputClass}
          />
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Description
          </label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Short description of the project..."
            className={inputClass + " resize-none"}
          />
        </div>

        {/* Tech Stack */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Tech Stack
          </label>
          <input
            type="text"
            value={form.tech_stack}
            onChange={(e) => setForm({ ...form, tech_stack: e.target.value })}
            placeholder="Next.js, Tailwind CSS, Supabase (comma separated)"
            className={inputClass}
          />
          <p className="text-xs text-gray-400 mt-1">Separate technologies with commas</p>
        </div>

        {/* Image Upload */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Project Image
          </label>
          {imagePreview ? (
            <div className="relative w-fit">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imagePreview} alt="Preview" className="h-40 rounded-xl object-cover border border-gray-200" />
              <button
                type="button"
                onClick={removeImage}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center hover:bg-red-200 transition-colors"
                title="Remove image"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 hover:border-violet-300 transition-colors relative">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <UploadCloud className="w-8 h-8 text-gray-400 mb-2" />
                <p className="mb-1 text-sm text-gray-500">
                  <span className="font-semibold text-violet-600">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-gray-400">PNG, JPG, WEBP (Max 2MB)</p>
              </div>
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleImageChange}
              />
            </label>
          )}
        </div>

        {/* Live URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Live Demo URL
          </label>
          <input
            type="url"
            value={form.live_url}
            onChange={(e) => setForm({ ...form, live_url: e.target.value })}
            placeholder="https://myproject.vercel.app"
            className={inputClass}
          />
        </div>

        {/* GitHub URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            GitHub URL
          </label>
          <input
            type="url"
            value={form.github_url}
            onChange={(e) => setForm({ ...form, github_url: e.target.value })}
            placeholder="https://github.com/user/repo"
            className={inputClass}
          />
        </div>



        {/* Featured toggle */}
        <div className="flex items-center gap-3 pt-6">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-10 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-violet-500/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600" />
            <span className="ml-3 text-sm font-medium text-gray-700 flex items-center gap-1.5">
              <Star size={14} className={form.featured ? "text-amber-500 fill-amber-500" : "text-gray-400"} />
              Featured project
            </span>
          </label>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors text-sm"
        >
          {loading ? (
            <><Loader2 size={15} className="animate-spin" /> {uploadStatus || "Saving..."}</>
          ) : (
            <><Save size={15} /> {isEdit ? "Update Project" : "Create Project"}</>
          )}
        </button>
        <Link
          href="/admin/projects"
          className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors text-sm"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}

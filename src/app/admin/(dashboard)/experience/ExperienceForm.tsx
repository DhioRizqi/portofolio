"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Save, Loader2 } from "lucide-react";
import Link from "next/link";
import type { Experience } from "@/types";

interface ExperienceFormProps {
  experience?: Experience;
}

export function ExperienceForm({ experience }: ExperienceFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const isEdit = !!experience;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: experience?.title ?? "",
    company: experience?.company ?? "",
    type: experience?.type ?? "work",
    start_date: experience?.start_date?.slice(0, 10) ?? "",
    end_date: experience?.end_date?.slice(0, 10) ?? "",
    is_current: experience?.is_current ?? false,
    description: experience?.description ?? "",
    sort_order: experience?.sort_order ?? 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const payload = {
      title: form.title,
      company: form.company,
      type: form.type as "work" | "education",
      start_date: form.start_date,
      end_date: form.is_current ? null : form.end_date || null,
      is_current: form.is_current,
      description: form.description || null,
      sort_order: 0,
    };

    let err;
    if (isEdit) {
      ({ error: err } = await supabase
        .from("experience")
        .update(payload)
        .eq("id", experience.id));
    } else {
      ({ error: err } = await supabase.from("experience").insert(payload));
    }

    if (err) {
      setError(err.message);
      setLoading(false);
    } else {
      router.push("/admin/experience");
      router.refresh();
    }
  };

  const inputClass =
    "w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all bg-white";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <p className="text-sm text-red-500 bg-red-50 border border-red-100 px-4 py-3 rounded-xl">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Position / Degree <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Frontend Developer"
            className={inputClass}
          />
        </div>

        {/* Company */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Company / Institution <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            required
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="e.g. PT. Awesome Company"
            className={inputClass}
          />
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Type <span className="text-red-400">*</span>
          </label>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value as "work" | "education" })}
            className={inputClass}
          >
            <option value="work">Work Experience</option>
            <option value="education">Education</option>
          </select>
        </div>



        {/* Start Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Start Date <span className="text-red-400">*</span>
          </label>
          <input
            type="date"
            required
            value={form.start_date}
            onChange={(e) => setForm({ ...form, start_date: e.target.value })}
            className={inputClass}
          />
        </div>

        {/* End Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            End Date
          </label>
          <input
            type="date"
            disabled={form.is_current}
            value={form.end_date}
            onChange={(e) => setForm({ ...form, end_date: e.target.value })}
            className={inputClass + (form.is_current ? " opacity-50 cursor-not-allowed" : "")}
          />
        </div>

        {/* Currently working / studying */}
        <div className="flex items-center gap-3 md:col-span-2">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={form.is_current}
              onChange={(e) => setForm({ ...form, is_current: e.target.checked, end_date: "" })}
              className="sr-only peer"
            />
            <div className="w-10 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-blue-500/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
            <span className="ml-3 text-sm font-medium text-gray-700">
              Currently {form.type === "work" ? "working here" : "studying here"}
            </span>
          </label>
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
            placeholder="Brief description of your role or studies..."
            className={inputClass + " resize-none"}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors text-sm"
        >
          {loading ? (
            <><Loader2 size={15} className="animate-spin" /> Saving...</>
          ) : (
            <><Save size={15} /> {isEdit ? "Update Entry" : "Create Entry"}</>
          )}
        </button>
        <Link
          href="/admin/experience"
          className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors text-sm"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}

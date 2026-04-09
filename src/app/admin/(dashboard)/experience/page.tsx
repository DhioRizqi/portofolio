import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Plus, Pencil, Briefcase, GraduationCap } from "lucide-react";
import type { Experience } from "@/types";
import { DeleteExperienceButton } from "@/app/admin/(dashboard)/experience/DeleteExperienceButton";

function formatDateRange(exp: Experience) {
  const start = new Date(exp.start_date).toLocaleDateString("id-ID", { month: "short", year: "numeric" });
  if (exp.is_current) return `${start} — Sekarang`;
  if (exp.end_date) {
    const end = new Date(exp.end_date).toLocaleDateString("id-ID", { month: "short", year: "numeric" });
    return `${start} — ${end}`;
  }
  return start;
}

export default async function ExperiencePage() {
  let experiences: Experience[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("experience")
      .select("*")
      .order("start_date", { ascending: true });
    if (data) experiences = data as Experience[];
  } catch {}

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Experience</h1>
          <p className="text-gray-500 text-sm mt-1">{experiences.length} entries total</p>
        </div>
        <Link
          href="/admin/experience/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
        >
          <Plus size={16} />
          Add Entry
        </Link>
      </div>

      {experiences.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
            <Briefcase size={24} className="text-blue-400" />
          </div>
          <p className="text-gray-500 text-sm">No experience entries yet.</p>
          <Link
            href="/admin/experience/new"
            className="inline-flex items-center gap-2 mt-4 text-blue-600 text-sm font-medium hover:underline"
          >
            <Plus size={14} />
            Add your first entry
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4 hover:shadow-sm transition-all"
            >
              {/* Icon */}
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  exp.type === "work"
                    ? "bg-violet-50 text-violet-600"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                {exp.type === "work" ? (
                  <Briefcase size={18} />
                ) : (
                  <GraduationCap size={18} />
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-900 text-sm">{exp.title}</h3>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full border ${
                      exp.type === "work"
                        ? "bg-violet-50 border-violet-200 text-violet-600"
                        : "bg-blue-50 border-blue-200 text-blue-600"
                    }`}
                  >
                    {exp.type === "work" ? "Work" : "Education"}
                  </span>
                  {exp.is_current && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-50 border border-green-200 text-green-600">
                      Active
                    </span>
                  )}
                </div>
                <p className="text-gray-500 text-xs mt-0.5">{exp.company}</p>
                <p className="text-gray-400 text-xs mt-0.5">{formatDateRange(exp)}</p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Link
                  href={`/admin/experience/${exp.id}`}
                  className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 hover:bg-blue-100 transition-colors"
                >
                  <Pencil size={14} />
                </Link>
                <DeleteExperienceButton id={exp.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

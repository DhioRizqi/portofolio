import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { FolderOpen, Briefcase, Plus, TrendingUp, Eye } from "lucide-react";

export default async function AdminDashboardPage() {
  let projectCount = 0;
  let experienceCount = 0;

  try {
    const supabase = await createClient();
    const [{ count: pc }, { count: ec }] = await Promise.all([
      supabase.from("projects").select("*", { count: "exact", head: true }),
      supabase.from("experience").select("*", { count: "exact", head: true }),
    ]);
    projectCount = pc ?? 0;
    experienceCount = ec ?? 0;
  } catch {}

  const stats = [
    {
      label: "Total Projects",
      value: projectCount,
      icon: FolderOpen,
      color: "text-violet-600 bg-violet-50",
      href: "/admin/projects",
    },
    {
      label: "Experience Entries",
      value: experienceCount,
      icon: Briefcase,
      color: "text-blue-600 bg-blue-50",
      href: "/admin/experience",
    },
  ];

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">
          Manage your portfolio content from here.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <TrendingUp size={16} className="text-gray-300 group-hover:text-green-400 transition-colors" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Link
            href="/admin/projects/new"
            className="flex items-center gap-3 p-4 rounded-xl border border-dashed border-gray-200 hover:border-violet-300 hover:bg-violet-50/50 transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center group-hover:bg-violet-100 transition-colors">
              <Plus size={16} className="text-violet-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Add Project</p>
              <p className="text-xs text-gray-400">Create a new portfolio entry</p>
            </div>
          </Link>

          <Link
            href="/admin/experience/new"
            className="flex items-center gap-3 p-4 rounded-xl border border-dashed border-gray-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
              <Plus size={16} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Add Experience</p>
              <p className="text-xs text-gray-400">Add work or education entry</p>
            </div>
          </Link>

          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 p-4 rounded-xl border border-dashed border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center group-hover:bg-gray-100 transition-colors">
              <Eye size={16} className="text-gray-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">View Portfolio</p>
              <p className="text-xs text-gray-400">See how your portfolio looks</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

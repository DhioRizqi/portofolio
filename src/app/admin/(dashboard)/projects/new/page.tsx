import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ProjectForm } from "../ProjectForm";

export default function NewProjectPage() {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-8">
        <Link
          href="/admin/projects"
          className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
        >
          <ArrowLeft size={16} className="text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Add Project</h1>
          <p className="text-gray-500 text-sm mt-0.5">Create a new portfolio project</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <ProjectForm />
      </div>
    </div>
  );
}

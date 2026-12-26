"use client";

import Link from "next/link";
import { FileText, Trash2, Clock3 } from "lucide-react";
import { apiRequest } from "@/lib/api";

type Props = {
  id: string;
  title: string;
  updated: string;
  owner: string;
  color: string;
  canDelete?: boolean;
};

export default function DocumentCard({
  id,
  title,
  updated,
  owner,
  color,
  canDelete,
}: Props) {
  const handleDelete = async () => {
    if (!confirm(`Delete "${title}"?`)) return;

    try {
      await apiRequest(`/documents/${id}`, { method: "DELETE" });
      window.location.reload();
    } catch (error) {
      alert(error instanceof Error ? error.message : "Delete failed");
    }
  };

  return (
    <div className="relative rounded-xl border border-gray-200 bg-white transition hover:border-blue-300 hover:shadow-md">
      <Link href={`/editor?id=${id}`} className="block p-4">
        <div
          className={`mb-5 flex h-36 items-center justify-center rounded-lg ${color}`}
        >
          <FileText size={48} className="text-blue-700" strokeWidth={1.3} />
        </div>

        <h3 className="font-semibold text-gray-800">{title}</h3>
        <p className="mt-1 text-xs text-gray-500">{owner}</p>

        <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
          <Clock3 size={14} />
          Edited {updated}
        </div>
      </Link>

      {canDelete && (
        <button
          onClick={handleDelete}
          aria-label="Delete document"
          className="absolute bottom-3 right-3 rounded-md p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
        >
          <Trash2 size={18} />
        </button>
      )}
    </div>
  );
}

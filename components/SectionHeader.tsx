import Link from "next/link";
import { Plus } from "lucide-react";

export default function SectionHeader() {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">All Documents</h2>
        <p className="mt-1 text-sm text-gray-500">
          Your recent workspace documents
        </p>
      </div>

      <Link
        href="/editor"
        className="flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
      >
        <Plus size={17} /> New Document
      </Link>
    </div>
  );
}

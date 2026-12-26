import Link from "next/link";
import { FileText, MoreHorizontal, Clock3 } from "lucide-react";

type Props = {
  id: string;
  title: string;
  updated: string;
  owner: string;
  color: string;
};

export default function DocumentCard({
  id,
  title,
  updated,
  owner,
  color,
}: Props) {
  return (
    <Link
      href={`/editor?id=${id}`}
      className="group block rounded-xl border border-gray-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-md"
    >
      <div
        className={`mb-5 flex h-36 items-center justify-center rounded-lg ${color}`}
      >
        <FileText size={48} className="text-blue-700" strokeWidth={1.3} />
      </div>

      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-gray-800">{title}</h3>
          <p className="mt-1 text-xs text-gray-500">{owner}</p>
        </div>
        <MoreHorizontal size={20} className="text-gray-400" />
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
        <Clock3 size={14} />
        Edited {updated}
      </div>
    </Link>
  );
}

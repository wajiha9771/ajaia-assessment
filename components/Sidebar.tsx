"use client";

import Link from "next/link";
import { FileText, Share2, Plus } from "lucide-react";

const menu = [
  { label: "My Documents", icon: FileText, href: "/" },
  { label: "Shared with me", icon: Share2, href: "/shared" },
];

export default function Sidebar() {
  return (
    <aside className="flex min-h-screen w-16 shrink-0 flex-col border-r border-gray-200 bg-white p-2 md:w-64 md:p-5">
      <div className="mb-9 flex items-center justify-center gap-3 md:justify-start">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-xl font-bold text-white">
          A
        </div>
        <div className="hidden md:block">
          <h1 className="text-xl font-bold text-gray-900">Ajaia Docs</h1>
          <p className="text-xs text-gray-500">Workspace</p>
        </div>
      </div>

      <Link
        href="/editor"
        aria-label="New Document"
        className="mb-7 flex items-center justify-center gap-2 rounded-lg bg-blue-700 py-3 font-medium text-white hover:bg-blue-800"
      >
        <Plus size={19} />
        <span className="hidden md:inline">New Document</span>
      </Link>

      <nav className="flex flex-col gap-1">
        {menu.map(({ label, icon: Icon, href }) => (
          <Link
            key={label}
            href={href}
            aria-label={label}
            className="flex items-center justify-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-gray-600 hover:bg-blue-50 hover:text-blue-700 md:justify-start"
          >
            <Icon size={19} />
            <span className="hidden md:inline">{label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto hidden border-t border-gray-100 pt-4 md:block">
        <p className="text-sm font-semibold text-gray-800">Wajiha Aslam</p>
        <p className="text-xs text-gray-500">Personal workspace</p>
      </div>
    </aside>
  );
}

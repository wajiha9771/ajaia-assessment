"use client";

import { Suspense } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

function SearchBox() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  return (
    <div className="flex w-48 items-center gap-2 rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 sm:w-64">
      <Search size={18} className="shrink-0 text-gray-500" />
      <input
        placeholder="Search documents..."
        defaultValue={params.get("q") ?? ""}
        key={pathname}
        onChange={(e) =>
          router.replace(`${pathname}?q=${encodeURIComponent(e.target.value)}`)
        }
        className="w-full min-w-0 bg-transparent text-sm text-gray-900 placeholder:text-gray-500 caret-gray-900 outline-none"
      />
    </div>
  );
}

export default function Topbar() {
  const pathname = usePathname();
  const title = pathname.startsWith("/shared")
    ? "Shared with Me"
    : "My Documents";

  return (
    <header className="flex min-h-19 flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3 md:px-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
        <p className="text-xs text-gray-500">
          Manage your documents in one place
        </p>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <Suspense fallback={null}>
          <SearchBox />
        </Suspense>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-800">
          WA
        </div>
      </div>
    </header>
  );
}

import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import EditorLoader from "../../components/EditorLoader";

export default function EditorPage() {
  return (
    <main className="min-h-screen bg-[#F4F7FC]">
      <header className="flex h-16 items-center gap-4 border-b bg-white px-6">
        <Link
          href="/"
          aria-label="Back"
          className="text-gray-500 hover:text-blue-700"
        >
          <ArrowLeft size={21} />
        </Link>
        <h1 className="font-semibold text-gray-900">Document Editor</h1>
      </header>

      <div className="p-4 md:p-10">
        <Suspense fallback={<p>Loading editor...</p>}>
          <EditorLoader />
        </Suspense>
      </div>
    </main>
  );
}

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import SectionHeader from "../components/SectionHeader";
import DocumentGrid from "../components/DocumentGrid";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-[#F4F7FC]">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <Topbar />

        <div className="p-8">
          <div className="mb-8 rounded-2xl bg-linear-to-r from-[#123B7A] to-[#2867B2] p-7 text-white">
            <p className="mb-2 text-sm text-blue-100">YOUR WORKSPACE</p>
            <h1 className="text-2xl font-bold">Welcome back, Wajiha!</h1>
            <p className="mt-2 text-sm text-blue-100">
              Create, manage and share your documents.
            </p>
          </div>

          <SectionHeader />
          <DocumentGrid />
        </div>
      </div>
    </main>
  );
}

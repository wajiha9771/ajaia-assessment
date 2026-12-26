import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import SharedDocuments from "../../components/SharedDocuments";

export default function SharedPage() {
  return (
    <main className="flex min-h-screen bg-[#F4F7FC]">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <Topbar />

        <div className="p-8">
          <h1 className="mb-2 text-2xl font-bold text-gray-900">
            Shared with Me
          </h1>

          <p className="mb-8 text-sm text-gray-500">
            Documents shared with your account.
          </p>

          <SharedDocuments />
        </div>
      </div>
    </main>
  );
}


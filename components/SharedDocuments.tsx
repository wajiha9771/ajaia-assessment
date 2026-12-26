"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import DocumentCard from "./DocumentCard";
import { apiRequest } from "@/lib/api";

type Document = {
  _id: string;
  title: string;
  owner: string;
  updatedAt: string;
};

const DEMO_EMAIL = "test@example.com";

function SharedList() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const query = (useSearchParams().get("q") ?? "").trim().toLowerCase();

  useEffect(() => {
    apiRequest(`/documents/shared/${encodeURIComponent(DEMO_EMAIL)}`)
      .then((result) => setDocuments(result.documents))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading shared documents...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  const filtered = documents.filter((doc) =>
    doc.title.toLowerCase().includes(query),
  );

  return (
    <>
      <p className="mb-4 text-sm text-gray-600">Demo user: {DEMO_EMAIL}</p>

      {!filtered.length && <p className="text-gray-500">No documents found.</p>}

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((document, index) => (
          <DocumentCard
            key={document._id}
            id={document._id}
            title={document.title}
            owner={document.owner}
            updated={new Date(document.updatedAt).toLocaleDateString()}
            color={["bg-blue-50", "bg-indigo-50", "bg-sky-50"][index % 3]}
          />
        ))}
      </section>
    </>
  );
}

export default function SharedDocuments() {
  return (
    <Suspense fallback={<p>Loading shared documents...</p>}>
      <SharedList />
    </Suspense>
  );
}

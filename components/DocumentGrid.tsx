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

const colors = ["bg-blue-50", "bg-indigo-50", "bg-sky-50"];

function DocumentGridContent() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const query = (useSearchParams().get("q") ?? "").trim().toLowerCase();

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const result = await apiRequest("/documents");
        const ownedDocuments = result.documents.filter(
          (doc: Document) => doc.owner === "Wajiha Aslam",
        );
        setDocuments(ownedDocuments);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load documents",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  if (loading) return <p>Loading documents...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  if (!documents.length) {
    return (
      <p className="text-gray-500">
        No documents yet. Create your first document!
      </p>
    );
  }

  const filtered = documents.filter((doc) =>
    doc.title.toLowerCase().includes(query),
  );

  if (!filtered.length) {
    return <p className="text-gray-500">No documents match your search.</p>;
  }

  return (
    <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {filtered.map((document, index) => (
        <DocumentCard
          key={document._id}
          id={document._id}
          title={document.title}
          owner={document.owner}
          updated={new Date(document.updatedAt).toLocaleDateString()}
          color={colors[index % colors.length]}
          canDelete
        />
      ))}
    </section>
  );
}

export default function DocumentGrid() {
  return (
    <Suspense fallback={<p>Loading documents...</p>}>
      <DocumentGridContent />
    </Suspense>
  );
}

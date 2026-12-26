"use client";

import dynamic from "next/dynamic";

const DocumentEditor = dynamic(() => import("./DocumentEditor"), {
  ssr: false,
  loading: () => <p className="p-8 text-gray-500">Loading editor...</p>,
});

export default function EditorLoader() {
  return <DocumentEditor />;
}

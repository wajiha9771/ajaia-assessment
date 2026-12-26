"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import { Save, Upload, Share2 } from "lucide-react";
import { apiRequest } from "@/lib/api";
import EditorToolbar from "./EditorToolbar";
import SharePanel from "./SharePanel";

export default function DocumentEditor() {
  const searchParams = useSearchParams();
  const existingId = searchParams.get("id");
  const fileRef = useRef<HTMLInputElement>(null);
  const loadedIdRef = useRef("");

  const [title, setTitle] = useState("Untitled Document");
  const [documentId, setDocumentId] = useState(existingId || "");
  const [status, setStatus] = useState("Ready");
  const [email, setEmail] = useState("");
  const [showShare, setShowShare] = useState(false);

  const editor = useEditor({
    extensions: [StarterKit, Underline],
    immediatelyRender: false,
    content:
      "<h2>Start writing your document</h2><p>Write something here...</p>",
    editorProps: {
      attributes: {
        class: "min-h-[500px] p-8 outline-none text-gray-900",
      },
    },
  });

  useEffect(() => {
    if (!editor || !existingId || loadedIdRef.current === existingId) return;
    loadedIdRef.current = existingId;

    const loadDocument = async () => {
      try {
        setStatus("Loading document...");
        const result = await apiRequest(`/documents/${existingId}`);
        setTitle(result.document.title);
        setDocumentId(result.document._id);
        editor.commands.setContent(result.document.content || "");
        setStatus("Document loaded");
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Load failed");
      }
    };

    loadDocument();
  }, [editor, existingId]);

  const saveDocument = async () => {
    if (!editor) return;

    if (!title.trim()) {
      setStatus("Title is required");
      return;
    }

    try {
      setStatus("Saving...");
      const result = await apiRequest(
        documentId ? `/documents/${documentId}` : "/documents",
        {
          method: documentId ? "PUT" : "POST",
          body: JSON.stringify({ title, content: editor.getHTML() }),
        },
      );
      const id = result.document._id;
      setDocumentId(id);
      loadedIdRef.current = id;
      window.history.replaceState(null, "", `/editor?id=${id}`);
      setStatus("All changes saved!");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Save failed");
    }
  };

  const shareDocument = async () => {
    if (!documentId) {
      setStatus("Please save the document before sharing");
      return;
    }

    try {
      setStatus("Sharing...");
      const result = await apiRequest(`/documents/${documentId}/share`, {
        method: "PATCH",
        body: JSON.stringify({ email }),
      });
      setStatus(result.message);
      setEmail("");
      setShowShare(false);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Sharing failed");
    }
  };

  const importFile = async (file?: File) => {
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".txt") || file.size > 500 * 1024) {
      setStatus("Select a TXT file smaller than 500 KB");
      return;
    }

    try {
      const text = await file.text();
      const paragraphs = text.split(/\r?\n/).map((line) => ({
        type: "paragraph",
        content: line ? [{ type: "text", text: line }] : [],
      }));
      editor?.commands.setContent({ type: "doc", content: paragraphs });
      setTitle(file.name.replace(/\.txt$/i, ""));
      // imported file becomes a new document
      setDocumentId("");
      loadedIdRef.current = "";
      window.history.replaceState(null, "", "/editor");
      setStatus("File imported. Click Save.");
    } catch {
      setStatus("Could not read this file");
    }

    if (fileRef.current) fileRef.current.value = "";
  };

  if (!editor) return null;

  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-gray-300 bg-white shadow-sm">
      <div className="flex flex-wrap items-center gap-3 border-b border-gray-300 bg-white p-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Document title"
          className="min-w-0 flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-xl font-semibold text-gray-900 outline-none placeholder:text-gray-400 focus:border-blue-700"
        />

        <input
          ref={fileRef}
          type="file"
          accept=".txt,text/plain"
          className="hidden"
          onChange={(e) => importFile(e.target.files?.[0])}
        />

        <button
          onClick={() => fileRef.current?.click()}
          className="flex items-center gap-2 rounded-lg border border-gray-400 bg-white px-3 py-2 text-sm font-semibold text-gray-800 hover:bg-blue-50"
        >
          <Upload size={17} /> Import TXT
        </button>

        <button
          onClick={saveDocument}
          className="flex items-center gap-2 rounded-lg bg-[#185ABD] px-4 py-2 font-semibold text-white hover:bg-[#123B7A]"
        >
          <Save size={17} /> Save
        </button>

        <button
          onClick={() => setShowShare(!showShare)}
          className="flex items-center gap-2 rounded-lg bg-[#185ABD] px-4 py-2 text-sm font-bold text-white shadow-sm hover:bg-[#123B7A]"
        >
          <Share2 size={17} /> Share
        </button>

        <span className="w-full text-sm font-medium text-gray-700">
          {status}
        </span>
      </div>

      {showShare && (
        <SharePanel email={email} setEmail={setEmail} onShare={shareDocument} />
      )}

      <EditorToolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}

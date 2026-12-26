"use client";

import { useEditorState, type Editor } from "@tiptap/react";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  List,
  ListOrdered,
  Heading2,
} from "lucide-react";

type Props = {
  editor: Editor;
};

export default function EditorToolbar({ editor }: Props) {
  const active = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor.isActive("bold"),
      italic: editor.isActive("italic"),
      underline: editor.isActive("underline"),
      heading: editor.isActive("heading", { level: 2 }),
      bulletList: editor.isActive("bulletList"),
      orderedList: editor.isActive("orderedList"),
    }),
  });

  const tools = [
    {
      icon: Bold,
      action: () => editor.chain().focus().toggleBold().run(),
      active: active.bold,
    },
    {
      icon: Italic,
      action: () => editor.chain().focus().toggleItalic().run(),
      active: active.italic,
    },
    {
      icon: UnderlineIcon,
      action: () => editor.chain().focus().toggleUnderline().run(),
      active: active.underline,
    },
    {
      icon: Heading2,
      action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
      active: active.heading,
    },
    {
      icon: List,
      action: () => editor.chain().focus().toggleBulletList().run(),
      active: active.bulletList,
    },
    {
      icon: ListOrdered,
      action: () => editor.chain().focus().toggleOrderedList().run(),
      active: active.orderedList,
    },
  ];

  return (
    <div className="flex flex-wrap gap-2 border-b border-gray-300 bg-gray-50 p-3">
      {tools.map(({ icon: Icon, action, active }, index) => (
        <button
          key={index}
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={action}
          className={`rounded-md border p-2 transition-colors ${
            active
              ? "border-blue-700 bg-blue-200 text-blue-900"
              : "border-gray-200 bg-white text-gray-800 hover:bg-blue-50"
          }`}
        >
          <Icon size={19} />
        </button>
      ))}
    </div>
  );
}

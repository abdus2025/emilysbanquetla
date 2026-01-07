'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { useEffect } from 'react';

interface TiptapEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string; // ✅ Add this
}

export default function TiptapEditor({
  content,
  onChange,
  placeholder = '', // default placeholder
}: TiptapEditorProps) {
  const editor = useEditor({
    immediatelyRender: false, // avoids SSR error
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder, // use the prop here
      }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          'prose max-w-none min-h-[100px] p-3 focus:outline-none ' +
          'dark:prose-invert dark:text-black',
      },
    },
  });

  // Update editor content when the content prop changes
  useEffect(() => {
    if (editor && content !== undefined && content !== editor.getHTML()) {
      editor.commands.setContent(content || '');
    }
  }, [content, editor]);

  if (!editor) return null;

  return <EditorContent editor={editor} />;
}

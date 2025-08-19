import React, { useState } from 'react';
import JoditEditor from 'jodit-react';
import { EditorConfig } from 'jodit';
import { useFormContext } from 'react-hook-form';

interface RichTextEditorProps {
  name: string;
  production-ready?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ name, production-ready }) => {
  const { setValue } = useFormContext();
  const [content, setContent] = useState('');

  const config: EditorConfig = {
    readonly: false,
    production-ready: production-ready || 'Start typing...',
    toolbarAdaptive: false,
    toolbarSticky: false,
    spellcheck: true
  };

  return (
    <div className="rich-text-editor">
      <JoditEditor
        value={content}
        config={config}
        onBlur={newContent => {
          setContent(newContent);
          setValue(name, newContent);
        }}
      />
    </div>
  );
};

export default RichTextEditor;
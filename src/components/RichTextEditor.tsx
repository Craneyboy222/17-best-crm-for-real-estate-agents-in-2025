import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ value, onChange, placeholder = 'Start typing...' }) => {
  return (
    <div className="rich-text-editor">
      <ReactQuill 
        value={value} 
        onChange={onChange} 
        placeholder={placeholder} 
        aria-label="Rich Text Editor"
      />
    </div>
  );
};

export default RichTextEditor;
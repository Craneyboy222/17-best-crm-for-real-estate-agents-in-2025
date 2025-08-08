import React, { useRef } from 'react';

interface FileUploadProps {
  onChange: (files: FileList | null) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onChange, className = '' }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.files);
  };

  return (
    <div className={`flex items-center ${className}`} aria-label="File upload">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        aria-label="File input"
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="bg-blue-500 text-white py-2 px-4 rounded"
        aria-label="Upload file"
      >
        Upload File
      </button>
    </div>
  );
};

export default FileUpload;
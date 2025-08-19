import React, { useRef } from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, className }) => {
  const fileInput = useRef<HTMLInputElement | null>(null);

  const handleFileInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div className={`flex items-center ${className}`}>
      <input
        type="file"
        ref={fileInput}
        onChange={handleFileInput}
        className="hidden"
        aria-label="file upload"
      />
      <button
        type="button"
        onClick={() => fileInput.current?.click()}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Upload File
      </button>
    </div>
  );
};

FileUpload.propTypes = {
  onFileSelect: PropTypes.func.isRequired,
  className: PropTypes.string
};

export default FileUpload;

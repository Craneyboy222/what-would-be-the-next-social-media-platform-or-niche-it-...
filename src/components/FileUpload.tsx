import React, { useState } from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, className }) => {
  const [fileName, setFileName] = useState('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onFileSelect(file);
    }
  };

  return (
    <div className={`file-upload ${className}`} aria-label="File Upload">
      <input type="file" onChange={handleFileChange} aria-label="Upload file" />
      {fileName && <p>Selected file: {fileName}</p>}
    </div>
  );
};

FileUpload.propTypes = {
  onFileSelect: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default FileUpload;

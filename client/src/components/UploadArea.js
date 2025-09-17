import React from 'react';

const UploadArea = ({ setImageUrl }) => {
  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/') && file.size <= 10 * 1024 * 1024) {
      setImageUrl(URL.createObjectURL(file));
    } else {
      alert('Please upload an image under 10MB.');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/') && file.size <= 10 * 1024 * 1024) {
      setImageUrl(URL.createObjectURL(file));
    } else {
      alert('Please upload an image under 10MB.');
    }
  };

  return (
    <div
      className="border-2 border-dashed border-gray-300 p-6 text-center rounded-lg hover:bg-gray-100 transition"
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <p className="mb-2">Drag & Drop your image here or</p>
      <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="fileInput" />
      <label htmlFor="fileInput" className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer">
        Upload
      </label>
    </div>
  );
};

export default UploadArea;
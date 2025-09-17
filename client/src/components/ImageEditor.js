import React, { useRef, useEffect } from 'react';

const ImageEditor = ({ imageUrl, setEditedImage }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!imageUrl) return;

    const img = new Image();
    img.src = imageUrl;
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0); // Placeholder: Will be replaced with edit logic
    };
  }, [imageUrl]);

  return (
    <div className="space-y-4">
      <div className="border-2 border-gray-300 rounded-lg overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-auto" />
      </div>
      <div className="bg-white p-4 rounded-lg shadow-lg grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Crop Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Crop</h3>
          <button className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition duration-200 mr-2">
            Crop 1:1
          </button>
          <input
            type="text"
            placeholder="Ratio (e.g., 4:3)"
            className="border border-gray-300 p-1 rounded-lg w-24"
          />
        </div>
        {/* Resize Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Resize</h3>
          <input
            type="number"
            placeholder="Width"
            className="border border-gray-300 p-1 rounded-lg w-20 mr-2"
          />
          <input
            type="number"
            placeholder="Height"
            className="border border-gray-300 p-1 rounded-lg w-20"
          />
          <button className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition duration-200 ml-2">
            Resize
          </button>
        </div>
        {/* Rotate & Flip Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Rotate & Flip</h3>
          <button className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition duration-200 mr-2">
            Rotate 90°
          </button>
          <button className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition duration-200">
            Flip Horizontal
          </button>
        </div>
        {/* Adjust Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Adjust</h3>
          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            className="w-full"
          />
        </div>
        {/* Filters Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Filters</h3>
          <button className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition duration-200 mr-2">
            Grayscale
          </button>
          <button className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition duration-200">
            Sepia
          </button>
        </div>
        {/* Text & Watermark Section */}
        <div className="col-span-2">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Text & Watermark</h3>
          <input
            type="text"
            placeholder="Add Text"
            className="border border-gray-300 p-1 rounded-lg w-1/3 mr-2"
          />
          <input
            type="text"
            placeholder="Watermark Text"
            className="border border-gray-300 p-1 rounded-lg w-1/3"
          />
        </div>
        {/* Download Section */}
        <div className="col-span-2 flex justify-end">
          <button
            onClick={() => setEditedImage(canvasRef.current.toDataURL('image/png'))} // Placeholder
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-200"
            disabled={!imageUrl}
          >
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;
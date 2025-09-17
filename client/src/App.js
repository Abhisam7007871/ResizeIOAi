import React, { useState } from 'react';
import UploadArea from './components/UploadArea';
import ImageEditor from './components/ImageEditor';
import CommandBox from './components/CommandBox';
import './App.css';

function App() {
  const [imageUrl, setImageUrl] = useState(null);
  const [editedImage, setEditedImage] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    alert('Login form here (implement later)');
    setIsAuthenticated(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <header className="bg-white shadow-md p-4">
        <h1 className="text-4xl font-bold text-center text-blue-600">ResizeIO</h1>
      </header>
      <main className="max-w-6xl mx-auto p-4">
        {!isAuthenticated ? (
          <div className="flex justify-center items-center h-64">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-xl font-semibold mb-4 text-gray-700">Welcome to ResizeIO</h2>
              <div className="space-x-4">
                <button
                  onClick={handleLogin}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                >
                  Login
                </button>
                <button
                  onClick={handleLogin}
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition duration-200"
                >
                  Register
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {!imageUrl ? (
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <UploadArea setImageUrl={setImageUrl} />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <ImageEditor imageUrl={imageUrl} setEditedImage={setEditedImage} />
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <CommandBox imageUrl={imageUrl} setEditedImage={setEditedImage} />
                </div>
                {editedImage && (
                  <div className="bg-white p-6 rounded-lg shadow-lg">
                    <div className="flex justify-center space-x-4">
                      <a
                        href={editedImage}
                        download="edited-image.png"
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                      >
                        Download PNG
                      </a>
                      <a
                        href={editedImage.replace('image/png', 'image/jpeg')}
                        download="edited-image.jpg"
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                      >
                        Download JPG
                      </a>
                      <a
                        href={editedImage.replace('image/png', 'image/webp')}
                        download="edited-image.webp"
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                      >
                        Download WebP
                      </a>
                      <button
                        onClick={() => {
                          setImageUrl(null);
                          setEditedImage(null);
                        }}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-200"
                      >
                        Upload New
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
import React, { useState } from 'react';

const CommandBox = ({ imageUrl, setEditedImage }) => {
  const [command, setCommand] = useState('');

  const parseCommand = (cmd) => {
    const [action, ...args] = cmd.split(' ');
    switch (action.toLowerCase()) {
      case 'resize':
        const [width, height] = args[0].split('x').map(Number);
        return { type: 'resize', width, height };
      case 'crop':
        const ratio = args[0];
        return { type: 'crop', x: 0, y: 0, width: ratio === '1:1' ? 200 : 320, height: ratio === '1:1' ? 200 : 180 };
      case 'compress':
        return { type: 'compress', size: parseInt(args[0]) || 1000000 }; // 1MB default
      default:
        return null;
    }
  };

  const handleCommand = () => {
    const edit = parseCommand(command);
    if (edit) {
      setEditedImage(`/api/process/${edit.type}?${new URLSearchParams(edit).toString()}`);
    } else {
      alert('Invalid command. Try "resize 1080x1080", "crop 1:1", or "compress to 1MB".');
    }
  };

  return (
    <div className="mt-4">
      <input
        type="text"
        value={command}
        onChange={(e) => setCommand(e.target.value)}
        placeholder="e.g., resize 1080x1080, crop 1:1, compress to 1MB"
        className="border p-2 rounded w-full"
      />
      <button onClick={handleCommand} className="bg-blue-500 text-white px-4 py-2 rounded mt-2">
        Apply Command
      </button>
    </div>
  );
};

export default CommandBox;
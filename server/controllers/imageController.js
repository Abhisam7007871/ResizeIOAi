const sharp = require('sharp');
const path = require('path');

exports.upload = (req, res) => {
  const imagePath = req.file.path;
  res.json({ message: 'Image uploaded', url: `/uploads/${req.file.filename}` });
};

exports.processResize = (req, res) => {
  const { width, height } = req.query;
  sharp(req.file.path)
    .resize(parseInt(width), parseInt(height))
    .toFile(path.join(__dirname, `../uploads/resized-${Date.now()}.jpg`), (err, info) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ url: `/uploads/resized-${info.fileOutName}` });
    });
};

exports.processCrop = (req, res) => {
  const { x, y, width, height } = req.query;
  sharp(req.file.path)
    .extract({ left: parseInt(x), top: parseInt(y), width: parseInt(width), height: parseInt(height) })
    .toFile(path.join(__dirname, `../uploads/cropped-${Date.now()}.jpg`), (err, info) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ url: `/uploads/cropped-${info.fileOutName}` });
    });
};

exports.processConvert = (req, res) => {
  const { format } = req.query;
  sharp(req.file.path)
    .toFormat(format)
    .toFile(path.join(__dirname, `../uploads/converted-${Date.now()}.${format}`), (err, info) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ url: `/uploads/converted-${info.fileOutName}` });
    });
};

exports.processCompress = (req, res) => {
  const { size } = req.query;
  sharp(req.file.path)
    .jpeg({ quality: 80 })
    .toFile(path.join(__dirname, `../uploads/compressed-${Date.now()}.jpg`), (err, info) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ url: `/uploads/compressed-${info.fileOutName}` });
    });
};

exports.command = (req, res) => {
  const { command } = req.body;
  const [action, ...args] = command.split(' ');
  let response = { type: 'error', message: 'Unknown command' };
  switch (action.toLowerCase()) {
    case 'resize':
      const [width, height] = args[0].split('x').map(Number);
      response = { type: 'resize', width, height };
      break;
    case 'crop':
      const ratio = args[0];
      response = { type: 'crop', x: 0, y: 0, width: ratio === '1:1' ? 200 : 320, height: ratio === '1:1' ? 200 : 180 };
      break;
    case 'compress':
      response = { type: 'compress', size: parseInt(args[0]) || 1000000 };
      break;
  }
  res.json(response);
};
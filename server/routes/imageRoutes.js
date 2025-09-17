const express = require('express');
const router = express.Router();
const multer = require('multer');
const { upload, processResize, processCrop, processConvert, processCompress, command } = require('../controllers/imageController');

const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const uploadMiddleware = multer({ storage });

router.post('/upload', uploadMiddleware.single('image'), upload);
router.post('/process/resize', uploadMiddleware.single('image'), processResize);
router.post('/process/crop', uploadMiddleware.single('image'), processCrop);
router.post('/process/convert', uploadMiddleware.single('image'), processConvert);
router.post('/process/compress', uploadMiddleware.single('image'), processCompress);
router.post('/command', command);

module.exports = router;
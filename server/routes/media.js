const express = require('express');
const router = express.Router();
const multer = require('multer');
const auth = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');
const Media = require('../models/Media');

// Set up memory storage for uploaded files (stores in memory as Buffer)
const storage = multer.memoryStorage();

// File size limit: 50MB (adjust as needed)
const upload = multer({ 
  storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB
  },
});

// @route   POST api/media/upload
// @desc    Upload image or video
// @access  Admin only
router.post('/upload', auth, adminMiddleware, upload.single('media'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: 'No file uploaded' });
    }

    // Create filename with timestamp
    const filename = `${Date.now()}-${req.file.originalname}`;

    const newMedia = new Media({
      user: req.user.id,
      filename: filename,
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
      data: req.file.buffer, // Store file buffer in MongoDB
    });

    const media = await newMedia.save();
    
    // Return media info without the data buffer to reduce response size
    res.json({
      _id: media._id,
      user: media.user,
      filename: media.filename,
      originalname: media.originalname,
      mimetype: media.mimetype,
      size: media.size,
      uploadDate: media.uploadDate,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/media
// @desc    Get all media (public - anyone can view)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const media = await Media.find()
      .select('-data') // Exclude file data from list to reduce response size
      .sort({ uploadDate: -1 });
    res.json(media);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/media/:id
// @desc    Get a specific media file by ID (public - anyone can view)
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    
    if (!media) {
      return res.status(404).json({ msg: 'Media not found' });
    }

    // Set appropriate headers
    res.set({
      'Content-Type': media.mimetype,
      'Content-Disposition': `inline; filename="${media.originalname}"`,
      'Content-Length': media.data.length,
    });

    // Send the file buffer
    res.send(media.data);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Media not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/media/:id
// @desc    Delete a media file
// @access  Admin only
router.delete('/:id', auth, adminMiddleware, async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    
    if (!media) {
      return res.status(404).json({ msg: 'Media not found' });
    }

    await Media.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Media deleted successfully' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Media not found' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = router;

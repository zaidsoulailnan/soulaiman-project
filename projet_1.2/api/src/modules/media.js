const express = require('express');
const router = express.Router();
const Minio = require('minio');

const minioClient = new Minio.Client({
  endPoint: process.env.MINIO_ENDPOINT || 'localhost',
  port: 9000,
  useSSL: false,
  accessKey: process.env.MINIO_ACCESS_KEY || 'minioadmin',
  secretKey: process.env.MINIO_SECRET_KEY || 'minioadmin'
});

// Upload URL (signed)
router.get('/upload', async (req,res)=>{
  const objectName = req.query.filename || 'file_'+Date.now();
  const url = await minioClient.presignedPutObject('uploads', objectName, 24*60*60);
  res.json({ upload_url: url, object_name: objectName });
});

// Placeholder: video processing
router.post('/process', async (req,res)=>{
  // In reality, a worker would pick file from minio, process via FFmpeg
  res.json({ status:'processing started' });
});

module.exports = router;

const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', async (req,res)=>{
  const { user_id, content } = req.body;
  const r = await db.query('INSERT INTO posts(user_id,content) VALUES($1,$2) RETURNING *',[user_id,content]);
  res.json(r.rows[0]);
});

router.get('/', async (req,res)=>{
  const r = await db.query('SELECT * FROM posts ORDER BY created_at DESC');
  res.json(r.rows);
});

module.exports = router;

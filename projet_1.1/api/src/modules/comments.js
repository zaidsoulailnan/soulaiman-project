const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', async (req,res)=>{
  const { post_id, user_id, content } = req.body;
  const r = await db.query('INSERT INTO comments(post_id,user_id,content) VALUES($1,$2,$3) RETURNING *',[post_id,user_id,content]);
  res.json(r.rows[0]);
});

router.get('/:post_id', async (req,res)=>{
  const r = await db.query('SELECT * FROM comments WHERE post_id=$1 ORDER BY created_at',[req.params.post_id]);
  res.json(r.rows);
});

module.exports = router;

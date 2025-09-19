const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/:id', async (req,res)=>{
  const r = await db.query('SELECT id,email,name,created_at FROM users WHERE id=$1',[req.params.id]);
  if(r.rowCount===0) return res.status(404).send({error:'not found'});
  res.json(r.rows[0]);
});

module.exports = router;

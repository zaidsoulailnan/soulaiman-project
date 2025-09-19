const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

router.post('/register', async (req, res) => {
  const { email, password, name } = req.body;
  if(!email || !password) return res.status(400).send({error:'missing'});
  const hash = await bcrypt.hash(password, 10);
  const result = await db.query('INSERT INTO users(email,password_hash,name) VALUES($1,$2,$3) RETURNING id,email,name', [email, hash, name]);
  res.json({user: result.rows[0]});
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const r = await db.query('SELECT id,email,password_hash FROM users WHERE email=$1', [email]);
  if(r.rowCount===0) return res.status(401).send({error:'invalid'});
  const user = r.rows[0];
  const ok = await bcrypt.compare(password, user.password_hash);
  if(!ok) return res.status(401).send({error:'invalid'});
  const token = jwt.sign({userId:user.id,email:user.email}, JWT_SECRET, {expiresIn:'15m'});
  res.json({access_token:token});
});

module.exports = router;

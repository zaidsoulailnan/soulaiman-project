const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const authRoutes = require('./modules/auth');
const userRoutes = require('./modules/users');
const postRoutes = require('./modules/posts');
const commentRoutes = require('./modules/comments');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/posts', postRoutes);
app.use('/comments', commentRoutes);

app.get('/health', (req, res) => res.json({ok:true}));

app.listen(4000, () => console.log('Backend Core API listening on port 4000'));

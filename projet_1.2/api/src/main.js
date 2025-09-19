const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mediaRoutes = require('./modules/media');
const WebSocket = require('ws');
const http = require('http');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/media', mediaRoutes);

const server = http.createServer(app);
const wss = new WebSocket.Server({ server, path: '/ws' });

wss.on('connection', (ws) => {
  ws.on('message', (message) => {
    // Broadcast to all clients
    wss.clients.forEach(client => {
      if(client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  });
  ws.send(JSON.stringify({ message: 'Welcome to WebSocket chat' }));
});

server.listen(4001, () => console.log('Realtime & Media API listening on 4001'));

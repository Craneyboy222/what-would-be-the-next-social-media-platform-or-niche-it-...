import express from 'express';
import http from 'http';
import { initApp } from './app';

const PORT = process.env.PORT || 3000;
const app = express();

initApp(app);

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
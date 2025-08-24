import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import initRoutes from './routes';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.json());

initRoutes(app);

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

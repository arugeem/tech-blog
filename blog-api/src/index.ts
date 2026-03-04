import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import net from 'net';
import fs from 'fs';
import path from 'path';
import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

import authRoutes from './routes/auth';
import postRoutes from './routes/posts';
import commentRoutes from './routes/comments';

const app = express();
const PREFERRED_PORT = Number(process.env.PORT) || 3001;
const PORT_FILE = path.resolve(__dirname, '../.port');

const adapter = new PrismaBetterSqlite3({ 
  url: process.env.DATABASE_URL || 'file:./dev.db' 
});
export const prisma = new PrismaClient({ adapter });

app.use(helmet());
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? 'https://your-production-domain.com' 
    : ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'http://localhost:5176'],
  credentials: true,
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/comments', commentRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const isPortAvailable = (port: number): Promise<boolean> =>
  new Promise((resolve) => {
    const server = net.createServer();
    server.once('error', () => resolve(false));
    server.once('listening', () => { server.close(); resolve(true); });
    server.listen(port);
  });

const findAvailablePort = async (start: number): Promise<number> => {
  for (let port = start; port < start + 10; port++) {
    if (await isPortAvailable(port)) return port;
  }
  throw new Error('No available port found');
};

(async () => {
  const port = await findAvailablePort(PREFERRED_PORT);

  if (port !== PREFERRED_PORT) {
    console.log(`⚠️  Port ${PREFERRED_PORT} in use — using port ${port}`);
  }

  fs.writeFileSync(PORT_FILE, String(port));

  app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
    console.log(`📊 Health check: http://localhost:${port}/api/health`);
  });
})();

process.on('SIGINT', async () => {
  if (fs.existsSync(PORT_FILE)) fs.unlinkSync(PORT_FILE);
  await prisma.$disconnect();
  process.exit(0);
});

export default app;
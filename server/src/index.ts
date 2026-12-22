import { existsSync } from 'node:fs';
import path from 'node:path';
import { createApp } from './app.js';
import { findRoot } from './config.js';

const root = findRoot();
const envFile = path.join(root, '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);

const port = Number(process.env.PORT) || 5000;
const app = createApp({ clientDir: path.join(root, 'client', 'dist'), production: process.env.NODE_ENV === 'production' });
const server = app.listen(port, () => console.log(`The website is running at http://localhost:${port}`));
for (const signal of ['SIGINT', 'SIGTERM'] as const) process.on(signal, () => server.close(() => process.exit(0)));

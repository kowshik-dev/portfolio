import serverless from 'serverless-http';
import app from '../../server/app.js';
import { connectDatabase, getDatabaseStatus } from '../../server/config/database.js';

const expressHandler = serverless(app);
let databasePromise;
const functionPrefix = '/.netlify/functions/api';

async function ensureDatabase() {
  if (!process.env.MONGODB_URI || getDatabaseStatus() === 'connected') return;

  if (!databasePromise) {
    databasePromise = connectDatabase(process.env.MONGODB_URI).finally(() => {
      if (getDatabaseStatus() !== 'connected') databasePromise = undefined;
    });
  }

  await databasePromise;
}

export async function handler(event, context) {
  await ensureDatabase();

  const eventPath = event.path || event.rawPath || '';
  const apiPath = eventPath.startsWith(functionPrefix)
    ? `/api${eventPath.slice(functionPrefix.length)}`
    : eventPath;
  const normalizedEvent = apiPath === eventPath
    ? event
    : { ...event, path: apiPath, rawPath: apiPath };

  return expressHandler(normalizedEvent, context);
}

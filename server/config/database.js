import mongoose from 'mongoose';

export async function connectDatabase(uri) {
  if (!uri) {
    console.warn('[database] MONGODB_URI is not configured; contact persistence is offline.');
    return false;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 7000 });
    console.log(`[database] connected to ${mongoose.connection.name}`);
    return true;
  } catch (error) {
    console.error(`[database] connection failed: ${error.message}`);
    return false;
  }
}

export function getDatabaseStatus() {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  return states[mongoose.connection.readyState] || 'unknown';
}

import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { jwt } from 'better-auth/plugins';
import { MongoClient } from 'mongodb';

let cachedAuth;

export function getAuth() {
  if (cachedAuth) return cachedAuth;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI environment variable is required.');
  const db = new MongoClient(uri).db(process.env.DB_NAME || 'caterpro');
  cachedAuth = betterAuth({
    database: mongodbAdapter(db),
    emailAndPassword: { enabled: true, minPasswordLength: 8 },
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? { socialProviders: { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } } }
      : {}),
    user: { additionalFields: { role: { type: 'string', defaultValue: 'customer', input: false } } },
    plugins: [jwt()],
  });
  return cachedAuth;
}

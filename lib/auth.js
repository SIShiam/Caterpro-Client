import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { jwt } from 'better-auth/plugins';
import { MongoClient } from 'mongodb';

let cachedAuth;

const productionOrigin = 'https://caterpro-client-nu.vercel.app';
const authBaseURL = process.env.BETTER_AUTH_URL?.trim()
  || (process.env.VERCEL ? productionOrigin : undefined);
const configuredTrustedOrigins = (process.env.BETTER_AUTH_TRUSTED_ORIGINS || '')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);

export function getAuth() {
  if (cachedAuth) return cachedAuth;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI environment variable is required.');
  const db = new MongoClient(uri).db(process.env.DB_NAME || 'caterpro');
  cachedAuth = betterAuth({
    ...(authBaseURL ? { baseURL: authBaseURL } : {}),
    trustedOrigins: [
      'http://localhost:3000',
      'http://127.0.0.1:3000',
      productionOrigin,
      ...configuredTrustedOrigins,
      ...(authBaseURL ? [new URL(authBaseURL).origin] : []),
    ],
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

import { createAuthClient } from 'better-auth/react';
export const authClient = createAuthClient();
const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000').replace(/\/$/, '');
export async function api(path, options = {}) {
  const t = await fetch('/api/auth/token').then(r => (r.ok ? r.json() : null)).catch(() => null);
  const res = await fetch(API_URL + path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(t && { Authorization: `Bearer ${t.token}` }), ...options.headers },
  });
  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`Unexpected response from server (${res.status})`);
  }
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}
export const taka = n => `৳${Number(n).toLocaleString('en-BD')}`;

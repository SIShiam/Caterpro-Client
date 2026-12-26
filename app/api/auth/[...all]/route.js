import { getAuth } from '@/lib/auth';
import { toNextJsHandler } from 'better-auth/next-js';

export const dynamic = 'force-dynamic';

export async function GET(req) {
  return toNextJsHandler(getAuth()).GET(req);
}

export async function POST(req) {
  return toNextJsHandler(getAuth()).POST(req);
}

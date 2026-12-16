import type { DemoRequest } from '../types/site';

/**
 * Where demo requests are sent. Set VITE_DEMO_ENDPOINT in .env
 * (e.g. a form handler, CRM webhook, or your own API route).
 */
const DEMO_ENDPOINT: string | undefined = import.meta.env.VITE_DEMO_ENDPOINT;

export interface SubmitResult {
  ok: boolean;
  message?: string;
}

export async function submitDemoRequest(request: DemoRequest): Promise<SubmitResult> {
  if (!DEMO_ENDPOINT) {
    // No endpoint yet: log in dev so the form can be built and tested.
    if (import.meta.env.DEV) console.info('[demoService] VITE_DEMO_ENDPOINT not set. Payload:', request);
    return { ok: true };
  }

  try {
    const res = await fetch(DEMO_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });
    if (!res.ok) return { ok: false, message: `Request failed (${res.status})` };
    return { ok: true };
  } catch {
    return { ok: false, message: 'Network error' };
  }
}

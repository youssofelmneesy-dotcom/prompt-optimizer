import { OptimizeRequest, OptimizeResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || '';

export async function optimizePrompt(request: OptimizeRequest): Promise<OptimizeResponse> {
  const response = await fetch(`${API_URL}/api/optimize`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
    throw new Error(error.detail || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

export async function checkHealth(): Promise<{ status: string; configured: boolean }> {
  const response = await fetch(`${API_URL}/api/health`);
  if (!response.ok) {
    throw new Error('Health check failed');
  }
  return response.json();
}

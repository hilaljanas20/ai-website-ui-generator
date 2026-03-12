import { GeneratedWebsite } from '../types';

export async function generateWebsite(prompt: string): Promise<GeneratedWebsite> {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ prompt }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Failed to generate website');
  }

  return response.json();
}

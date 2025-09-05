'use server';

import { recognizeWasteType } from '@/ai/flows/waste-type-recognition';
import type { RecognizeWasteTypeOutput } from '@/ai/flows/waste-type-recognition';

export async function processImageWithAI(photoDataUri: string): Promise<RecognizeWasteTypeOutput> {
  if (!photoDataUri) {
    throw new Error('Image data is missing.');
  }

  try {
    const result = await recognizeWasteType({ photoDataUri });
    return result;
  } catch (error) {
    console.error('Error in AI processing:', error);
    throw new Error('Failed to process image with AI.');
  }
}

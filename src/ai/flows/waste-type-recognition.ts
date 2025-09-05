'use server';

/**
 * @fileOverview Recognizes waste type from an image using computer vision.
 *
 * - recognizeWasteType - A function that handles the waste type recognition process.
 * - RecognizeWasteTypeInput - The input type for the recognizeWasteType function.
 * - RecognizeWasteTypeOutput - The return type for the recognizeWasteType function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecognizeWasteTypeInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the waste, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type RecognizeWasteTypeInput = z.infer<typeof RecognizeWasteTypeInputSchema>;

const RecognizeWasteTypeOutputSchema = z.object({
  wasteType: z.string().describe('The predicted type of waste in the image.'),
});
export type RecognizeWasteTypeOutput = z.infer<typeof RecognizeWasteTypeOutputSchema>;

export async function recognizeWasteType(input: RecognizeWasteTypeInput): Promise<RecognizeWasteTypeOutput> {
  return recognizeWasteTypeFlow(input);
}

const recognizeWasteTypePrompt = ai.definePrompt({
  name: 'recognizeWasteTypePrompt',
  input: {schema: RecognizeWasteTypeInputSchema},
  output: {schema: RecognizeWasteTypeOutputSchema},
  prompt: `You are an expert in waste management and can identify different types of waste from images.

  Analyze the following image and identify the waste type.

  Photo: {{media url=photoDataUri}}
  
  Respond with the predicted waste type.
  `,
});

const recognizeWasteTypeFlow = ai.defineFlow(
  {
    name: 'recognizeWasteTypeFlow',
    inputSchema: RecognizeWasteTypeInputSchema,
    outputSchema: RecognizeWasteTypeOutputSchema,
  },
  async input => {
    const {output} = await recognizeWasteTypePrompt(input);
    return output!;
  }
);

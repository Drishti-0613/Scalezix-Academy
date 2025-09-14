'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating theme and color palette suggestions based on an organization's description.
 *
 * - generateThemePalette - A function that takes an organization description and returns theme and color palette suggestions.
 * - GenerateThemePaletteInput - The input type for the generateThemePalette function.
 * - GenerateThemePaletteOutput - The return type for the generateThemePalette function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateThemePaletteInputSchema = z.object({
  organizationDescription: z
    .string()
    .describe('A detailed description of the organization, its mission, and its values.'),
});
export type GenerateThemePaletteInput = z.infer<typeof GenerateThemePaletteInputSchema>;

const GenerateThemePaletteOutputSchema = z.object({
  themeSuggestion: z.string().describe('A suggested theme name for the organization.'),
  primaryColor: z.string().describe('A suggested primary color in hex code format (e.g., #4B0082).'),
  secondaryColor: z.string().describe('A suggested secondary color in hex code format (e.g., #E6E6FA).'),
  accentColor: z.string().describe('A suggested accent color in hex code format (e.g., #FF00FF).'),
  fontSuggestion: z.string().describe('A suggested font for the organization.'),
});
export type GenerateThemePaletteOutput = z.infer<typeof GenerateThemePaletteOutputSchema>;

export async function generateThemePalette(input: GenerateThemePaletteInput): Promise<GenerateThemePaletteOutput> {
  return generateThemePaletteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateThemePalettePrompt',
  input: {schema: GenerateThemePaletteInputSchema},
  output: {schema: GenerateThemePaletteOutputSchema},
  prompt: `Based on the following organization description: {{{organizationDescription}}}, suggest a suitable theme, primary color, secondary color, accent color, and font.

Theme Suggestion:
Primary Color (hex code):
Secondary Color (hex code):
Accent Color (hex code):
Font Suggestion: `,
});

const generateThemePaletteFlow = ai.defineFlow(
  {
    name: 'generateThemePaletteFlow',
    inputSchema: GenerateThemePaletteInputSchema,
    outputSchema: GenerateThemePaletteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

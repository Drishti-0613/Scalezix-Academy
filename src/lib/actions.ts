"use server";

import { generateThemePalette, GenerateThemePaletteOutput } from '@/ai/flows/generate-theme-palette';
import { z } from 'zod';

const schema = z.object({
  description: z.string().min(10, 'Description must be at least 10 characters.'),
});

export type FormState = {
  message: string;
  palette: GenerateThemePaletteOutput | null;
  error?: boolean;
};

export async function getThemeSuggestions(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = schema.safeParse({
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.description?.join(', ') || 'Invalid input.',
      palette: null,
      error: true,
    };
  }

  try {
    const result = await generateThemePalette({
      organizationDescription: validatedFields.data.description,
    });
    return {
      message: 'Here are your theme suggestions!',
      palette: result,
      error: false,
    };
  } catch (e) {
    console.error(e);
    return {
      message: 'An unexpected error occurred. Please try again.',
      palette: null,
      error: true,
    };
  }
}

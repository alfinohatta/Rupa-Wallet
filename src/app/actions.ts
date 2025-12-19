'use server';

import { personalizeCharacterDialogue } from '@/ai/flows/personalized-character-dialogue';
import type { PersonalizedCharacterDialogueInput } from '@/ai/flows/personalized-character-dialogue';

export async function generateDialogueAction(
  input: PersonalizedCharacterDialogueInput
) {
  try {
    const result = await personalizeCharacterDialogue(input);
    return { dialogue: result.dialogue };
  } catch (error) {
    console.error('Error generating dialogue:', error);
    return {
      dialogue: "I'm sorry, I'm having trouble connecting to my thoughts right now. Please try again in a moment.",
      error: 'Failed to generate dialogue.',
    };
  }
}

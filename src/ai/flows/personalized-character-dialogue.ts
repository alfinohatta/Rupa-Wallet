'use server';
/**
 * @fileOverview A Genkit flow for personalizing 3D character dialogues based on user interactions and preferences.
 *
 * - personalizeCharacterDialogue - A function that personalizes character dialogues.
 * - PersonalizedCharacterDialogueInput - The input type for the personalizeCharacterDialogue function.
 * - PersonalizedCharacterDialogueOutput - The return type for the personalizeCharacterDialogue function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCharacterDialogueInputSchema = z.object({
  userHistory: z
    .string()
    .describe(
      'A summary of the user history, including past interactions and preferences.'
    ),
  characterName: z.string().describe('The name of the 3D character.'),
  topic: z.string().describe('The topic of the dialogue.'),
});
export type PersonalizedCharacterDialogueInput = z.infer<
  typeof PersonalizedCharacterDialogueInputSchema
>;

const PersonalizedCharacterDialogueOutputSchema = z.object({
  dialogue: z.string().describe('The personalized dialogue for the character.'),
});
export type PersonalizedCharacterDialogueOutput = z.infer<
  typeof PersonalizedCharacterDialogueOutputSchema
>;

export async function personalizeCharacterDialogue(
  input: PersonalizedCharacterDialogueInput
): Promise<PersonalizedCharacterDialogueOutput> {
  return personalizeCharacterDialogueFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCharacterDialoguePrompt',
  input: {schema: PersonalizedCharacterDialogueInputSchema},
  output: {schema: PersonalizedCharacterDialogueOutputSchema},
  prompt: `You are a dialogue writer for a 3D character named {{{characterName}}}.

  The character is discussing the topic of {{{topic}}}.

  Based on the following user history, create a personalized dialogue for the character:

  {{{userHistory}}}

  Dialogue:`,
});

const personalizeCharacterDialogueFlow = ai.defineFlow(
  {
    name: 'personalizedCharacterDialogueFlow',
    inputSchema: PersonalizedCharacterDialogueInputSchema,
    outputSchema: PersonalizedCharacterDialogueOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';

import { personalizeCharacterDialogue } from '@/ai/flows/personalized-character-dialogue';
import type { PersonalizedCharacterDialogueInput } from '@/ai/flows/personalized-character-dialogue';
import { z } from 'zod';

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


const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export async function handleContactForm(values: unknown) {
  const parsed = contactFormSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, error: 'Invalid form data.' };
  }

  const { name, email, message } = parsed.data;

  // Here you would typically send an email, save to a database, etc.
  // For this example, we'll just log it to the console.
  console.log('New contact form submission:');
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Message:', message);

  // Simulate a delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { success: true };
}

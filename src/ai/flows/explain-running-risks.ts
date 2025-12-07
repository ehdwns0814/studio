'use server';

/**
 * @fileOverview Explains the risk assessment results in detail, providing personalized recommendations based on the detected risks and similar videos.
 *
 * - explainRunningRisks - A function that handles the explanation of running risks.
 * - ExplainRunningRisksInput - The input type for the explainRunningRisks function.
 * - ExplainRunningRisksOutput - The return type for the explainRunningRisks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainRunningRisksInputSchema = z.object({
  kneeAngle: z.number().describe('The measured knee angle in degrees.'),
  cadence: z.number().describe('The measured cadence in steps per minute.'),
  leanAngle: z.number().describe('The measured upper body lean angle in degrees.'),
  riskLevel: z
    .enum(['safe', 'caution', 'danger'])
    .describe('The overall risk level (safe, caution, or danger).'),
});
export type ExplainRunningRisksInput = z.infer<typeof ExplainRunningRisksInputSchema>;

const ExplainRunningRisksOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'A detailed explanation of the risk assessment results, including personalized recommendations.'
    ),
});
export type ExplainRunningRisksOutput = z.infer<typeof ExplainRunningRisksOutputSchema>;

export async function explainRunningRisks(
  input: ExplainRunningRisksInput
): Promise<ExplainRunningRisksOutput> {
  return explainRunningRisksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainRunningRisksPrompt',
  input: {schema: ExplainRunningRisksInputSchema},
  output: {schema: ExplainRunningRisksOutputSchema},
  prompt: `You are an expert running coach who explains running form and risks in an easy-to-understand manner.

  Based on the following running metrics, provide a detailed explanation of the risk assessment results and personalized recommendations to improve running form and reduce the risk of injury.  Consider common running injuries associated with each metric and suggest corrective actions.

  Knee Angle: {{{kneeAngle}}} degrees
  Cadence: {{{cadence}}} steps per minute
  Lean Angle: {{{leanAngle}}} degrees
  Overall Risk Level: {{{riskLevel}}}

  In your explanation, use specific examples and analogies to clarify complex concepts. For instance, relate knee angle to common knee injuries, cadence to efficient running, and lean angle to balance and stability. 

  If the overall risk level is "safe", congratulate the runner on their good form and provide tips for maintaining it. If the risk level is "caution" or "danger", clearly outline the areas of concern and provide actionable steps for improvement.  Include stretches, exercises, or form adjustments.
  `,
});

const explainRunningRisksFlow = ai.defineFlow(
  {
    name: 'explainRunningRisksFlow',
    inputSchema: ExplainRunningRisksInputSchema,
    outputSchema: ExplainRunningRisksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

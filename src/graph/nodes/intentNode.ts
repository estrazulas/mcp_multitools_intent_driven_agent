import { AIMessage } from 'langchain';
import { OpenRouterService } from '../../services/openRouterService.ts';
import type { GraphState } from '../state.ts';
import { get } from 'http';
import { getSystemPrompt, type IntentData, IntentSchema } from '../../prompts/v1/identifyIntent.ts';

export function intentNode(openRouterService: OpenRouterService) {
    return async (state: GraphState): Promise<Partial<GraphState>> => {
        console.log('🧠 Intent node processing...');
        try {
            const rawQuestion = state.messages.at(-1)!.text as string;
            const result = await openRouterService.generateStructured(
                getSystemPrompt(),
                rawQuestion,
                IntentSchema
            );

            const parsed= result.data as IntentData;
            if(!parsed || !parsed.intent || !parsed.fileType) {
                console.error('Invalid intent response:', parsed);
                throw new Error('Invalid intent response');
            }

            parsed.fileName = `report.${parsed.fileType}`;
            console.log('Identified intent:', parsed.intent);
            console.log('Determined file type:', parsed.fileType);
            console.log('Assigned file name:', parsed.fileName);


            return {
                intent: parsed.intent,
                fileContent: parsed.fileContent ?? '',
                fileName: parsed.fileName,
            };

        } catch (error) {
            console.error('Intent node error:', error);
            return {
                messages: [new AIMessage('Sorry, I had trouble understanding the intent. Please rephrase your question or provide more details.')],
                error: error instanceof Error ? error.message : 'Unknown error',
            };
        }
    };
}

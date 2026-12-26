import type { ConceptId } from '../../data/outline';

// In the same order as the prompts in strings.ts.
export const questions: { answer: ConceptId; options: ConceptId[] }[] = [
  { answer: 'hallucination', options: ['rag', 'hallucination', 'token'] },
  { answer: 'window', options: ['window', 'evals', 'embeddings'] },
  { answer: 'embeddings', options: ['llm', 'mcp', 'embeddings'] },
  { answer: 'injection', options: ['harness', 'injection', 'guardrails'] },
  { answer: 'evals', options: ['evals', 'approval', 'tools'] },
  { answer: 'rag', options: ['agent', 'token', 'rag'] },
  { answer: 'agent', options: ['mcp', 'agent', 'curation'] },
  { answer: 'harness', options: ['harness', 'window', 'hallucination'] },
];

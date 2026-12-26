import {
  BookSearch,
  Bot,
  Cable,
  Fence,
  FlaskConical,
  Ghost,
  Layers,
  ListFilter,
  PanelTopDashed,
  Scissors,
  Syringe,
  TextCursorInput,
  UserCheck,
  Waypoints,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

// Site structure. Texts live in src/i18n.
export const parts = [
  { id: 'model', concepts: ['llm', 'token', 'hallucination'] },
  { id: 'context', concepts: ['window', 'embeddings', 'rag'] },
  { id: 'actions', concepts: ['tools', 'mcp', 'agent'] },
  { id: 'system', concepts: ['curation', 'harness', 'evals'] },
  { id: 'safety', concepts: ['injection', 'guardrails', 'approval'] },
] as const;

export type Part = (typeof parts)[number];
export type PartId = Part['id'];
export type ConceptId = Part['concepts'][number];

export const conceptIds: ConceptId[] = parts.flatMap((part) => [...part.concepts]);

export const conceptIcons: Record<ConceptId, LucideIcon> = {
  llm: TextCursorInput,
  token: Scissors,
  hallucination: Ghost,
  window: PanelTopDashed,
  embeddings: Waypoints,
  rag: BookSearch,
  tools: Wrench,
  mcp: Cable,
  agent: Bot,
  curation: ListFilter,
  harness: Layers,
  evals: FlaskConical,
  injection: Syringe,
  guardrails: Fence,
  approval: UserCheck,
};

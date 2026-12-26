import type { ComponentType } from 'react';
import type { ConceptId } from '../data/outline';
import { AgentDemo } from './agent/AgentDemo';
import { ApprovalDemo } from './approval/ApprovalDemo';
import { CurationDemo } from './curation/CurationDemo';
import { EmbeddingsDemo } from './embeddings/EmbeddingsDemo';
import { EvalsDemo } from './evals/EvalsDemo';
import { GuardrailsDemo } from './guardrails/GuardrailsDemo';
import { HallucinationDemo } from './hallucination/HallucinationDemo';
import { HarnessDemo } from './harness/HarnessDemo';
import { InjectionDemo } from './injection/InjectionDemo';
import { LlmDemo } from './llm/LlmDemo';
import { McpDemo } from './mcp/McpDemo';
import { RagDemo } from './rag/RagDemo';
import { TokenDemo } from './token/TokenDemo';
import { ToolsDemo } from './tools/ToolsDemo';
import { WindowDemo } from './window/WindowDemo';

export const demos: Record<ConceptId, ComponentType> = {
  llm: LlmDemo,
  token: TokenDemo,
  hallucination: HallucinationDemo,
  window: WindowDemo,
  embeddings: EmbeddingsDemo,
  rag: RagDemo,
  tools: ToolsDemo,
  mcp: McpDemo,
  agent: AgentDemo,
  curation: CurationDemo,
  harness: HarnessDemo,
  evals: EvalsDemo,
  injection: InjectionDemo,
  guardrails: GuardrailsDemo,
  approval: ApprovalDemo,
};

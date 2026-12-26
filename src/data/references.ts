import type { ConceptId } from './outline';

interface Reference {
  label: string;
  url: string;
}

// Paper and article titles stay in their original language.
export const references: Record<ConceptId, Reference[]> = {
  llm: [
    {
      label: 'Vaswani et al. Attention Is All You Need. 2017',
      url: 'https://arxiv.org/abs/1706.03762',
    },
  ],
  token: [
    {
      label: 'Sennrich et al. Neural Machine Translation of Rare Words with Subword Units. 2016',
      url: 'https://arxiv.org/abs/1508.07909',
    },
  ],
  hallucination: [
    {
      label: 'Kalai et al. Why Language Models Hallucinate. 2025',
      url: 'https://arxiv.org/abs/2509.04664',
    },
  ],
  window: [
    {
      label: 'Liu et al. Lost in the Middle: How Language Models Use Long Contexts. 2023',
      url: 'https://arxiv.org/abs/2307.03172',
    },
  ],
  embeddings: [
    { label: 'Reimers, Gurevych. Sentence-BERT. 2019', url: 'https://arxiv.org/abs/1908.10084' },
  ],
  rag: [
    {
      label: 'Lewis et al. Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. 2020',
      url: 'https://arxiv.org/abs/2005.11401',
    },
  ],
  tools: [{ label: 'Schick et al. Toolformer. 2023', url: 'https://arxiv.org/abs/2302.04761' }],
  mcp: [
    {
      label: 'Anthropic. Introducing the Model Context Protocol. 2024',
      url: 'https://www.anthropic.com/news/model-context-protocol',
    },
  ],
  agent: [
    {
      label: 'Yao et al. ReAct: Synergizing Reasoning and Acting in Language Models. 2022',
      url: 'https://arxiv.org/abs/2210.03629',
    },
  ],
  curation: [
    {
      label: 'Anthropic. Effective context engineering for AI agents. 2025',
      url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',
    },
  ],
  harness: [
    {
      label: 'Anthropic. Effective harnesses for long-running agents. 2025',
      url: 'https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents',
    },
  ],
  evals: [
    {
      label: 'Zheng et al. Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena. 2023',
      url: 'https://arxiv.org/abs/2306.05685',
    },
  ],
  injection: [
    {
      label: 'Greshake et al. Not what you’ve signed up for: Indirect Prompt Injection. 2023',
      url: 'https://arxiv.org/abs/2302.12173',
    },
    {
      label: 'Willison. The lethal trifecta for AI agents. 2025',
      url: 'https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/',
    },
  ],
  guardrails: [
    { label: 'Rebedea et al. NeMo Guardrails. 2023', url: 'https://arxiv.org/abs/2310.10501' },
  ],
  approval: [
    {
      label: 'Mozannar et al. Magentic-UI: Towards Human-in-the-loop Agentic Systems. 2025',
      url: 'https://arxiv.org/abs/2507.22358',
    },
  ],
};

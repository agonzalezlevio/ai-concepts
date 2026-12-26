import type { Texts } from './es';

export const en: Texts = {
  title: '15 AI concepts',
  brand: 'AI concepts',
  navLabel: 'Parts',
  menu: 'Concepts',
  close: 'Close',
  tried: 'tried',
  progress: (done: number, total: number) =>
    done ? `You tried ${done} of ${total}` : 'Tap a concept to start',
  switchLang: 'Español',
  heroTitle: '15 AI concepts you can try',
  heroText:
    'Each concept comes with a short explanation and a demo. Start with the idea that holds up all the others: a language model writes by picking one piece of text at a time.',
  tip: 'In practice',
  source: 'Source',
  sources: 'Sources',
  part: 'Part',
  quizNav: 'Review',
  simulated:
    'The demos are simulations with sample data and run in your browser. The only real component is the tokenizer in concept 2.',
  code: 'Code on GitHub',
  parts: {
    model: ['The model', 'What it is and how it writes'],
    context: ['The context', 'What it gets to see'],
    actions: ['The actions', 'How it goes from text to doing'],
    system: ['The system', 'What gets built around it'],
    safety: ['Safety', 'What can go wrong and how to stop it'],
  },
  concepts: {
    llm: {
      name: 'LLM',
      alt: 'Large language model',
      body: [
        'An LLM takes a text and works out ==which piece could come next==. It picks one, adds it and repeats until the answer is done. That single task, learned from huge amounts of text, produces code, translations and conversations.',
        'Temperature sets how much risk it takes when picking. When it is low, the most likely option almost always wins. When it is high, the rare ones get more chances.',
      ],
      tip: 'If your model lets you set it, use a low temperature to extract data and a higher one to look for ideas.',
    },
    token: {
      name: 'Token',
      alt: 'The unit of text',
      body: [
        'The model reads tokens: ==pieces of text== that can be a whole word, half a word or a punctuation mark. Each piece has a number, and the model works with those numbers.',
        'Context limits and API prices are measured in tokens, both the ones you send and the ones you get back. Each model family splits text in its own way.',
      ],
      tip: 'Measure with your own model’s tokenizer before you estimate costs.',
    },
    hallucination: {
      name: 'Hallucination',
      alt: 'Confident and wrong',
      body: [
        'The model generates likely text, and ==what is likely is sometimes false==. So it can give you a quote, a date or a link that does not exist, with the same confidence as a true one.',
        'Giving it the source and allowing it to say “I don’t know” reduces the problem but does not remove it.',
      ],
      tip: 'Open every link and look up every citation before you publish them.',
    },
    window: {
      name: 'Context window',
      alt: 'What fits in one call',
      body: [
        'It is everything the model sees when it answers: instructions, conversation, files and what it is writing. ==What does not fit does not exist for it==.',
        'Because it has a token limit, many apps drop or summarize the oldest part of a long chat. And a fact that fits is not always used well, especially when it sits in the middle of a very long text.',
      ],
      tip: 'Repeat critical facts close to your question, or start a new conversation.',
    },
    embeddings: {
      name: 'Embeddings',
      alt: 'Vectors of meaning',
      body: [
        'An embedding turns a text into a list of numbers that represents its meaning. Two sentences that mean something similar ==end up close together==, even with no words in common.',
        'That distance lets you search by meaning, group texts or recommend similar content.',
      ],
      tip: 'Combine search by meaning with exact word search: codes and proper names usually need the second one.',
    },
    rag: {
      name: 'RAG',
      alt: 'Retrieval-augmented generation',
      body: [
        'Before answering, the system looks for relevant information and ==puts it in the context==. That way the model can answer about documents it never saw in training.',
        'Quality depends on the search. If it brings the wrong passage, the answer is wrong even with an excellent model.',
      ],
      tip: 'When it fails, check which passages were retrieved first, and the prompt second.',
    },
    tools: {
      name: 'Tool calling',
      alt: 'Also called function calling',
      body: [
        'The model does not run anything itself. It writes a request with a function name and its inputs, ==your program runs it== and hands back the result.',
        'You define which tools exist and what each one takes. The model decides when to use them.',
      ],
      tip: 'Give it only the tools the task needs, and validate the inputs before running anything.',
    },
    mcp: {
      name: 'MCP',
      alt: 'Model Context Protocol',
      body: [
        'It is an open protocol for connecting AI apps to tools and data. Without a standard, every app needs a different integration with every service.',
        'With MCP, ==each service is connected once== and works with any compatible app.',
      ],
      tip: 'Only install MCP servers you trust: they can read data and take actions.',
    },
    agent: {
      name: 'Agent',
      alt: 'An LLM that keeps going',
      body: [
        'An agent is an LLM with tools that ==works in a loop==: it decides a step, runs it, looks at the result and picks the next one until the goal is met.',
        'You give it the goal and it finds the path. It does not always know when to stop, so it needs a limit on steps, time or money.',
      ],
      tip: 'Give it a way to check its own work, such as a test that has to pass.',
    },
    curation: {
      name: 'Context engineering',
      alt: 'Choosing what goes in',
      body: [
        'It means deciding ==what goes into the context== at each step and what stays out: instructions, files, results, memory.',
        'More information does not always help. Old or irrelevant material takes up space, distracts and can contradict what matters.',
      ],
      tip: 'On long tasks, keep notes elsewhere and bring in each fact when it is needed.',
    },
    harness: {
      name: 'Harness',
      alt: 'What wraps the model',
      body: [
        'It is the code around the model: the loop, the tools, the permissions, the retries and the context handling. Claude Code and Codex are two examples.',
        'That is why ==the same model== can perform very differently in two products.',
      ],
      tip: 'If an agent fails, check the harness before you switch models.',
    },
    evals: {
      name: 'Evals',
      alt: 'Evaluations',
      body: [
        'They are tests that measure whether your system answers well. Without them, you change a prompt and ==cannot tell if it got better or worse==.',
        'You collect real cases, define what you expect from each and run them all on every change. When there is no single right answer, another model can act as the judge.',
      ],
      tip: 'Start with a few cases taken from real mistakes and add one for every new failure.',
    },
    injection: {
      name: 'Prompt injection',
      alt: 'Orders hidden in the data',
      body: [
        'The model receives your instructions and the content it reads as one text. Attackers use that and ==hide orders in an email, a web page or a file== so the assistant obeys them.',
        'The serious risk appears when three things come together: content from strangers, access to private data and a way to send it out. Telling the model to ignore such orders helps, but it is not a guarantee.',
      ],
      tip: 'Remove at least one of the three. It is more reliable than any sentence in the prompt.',
    },
    guardrails: {
      name: 'Guardrails',
      alt: 'Checks on both sides',
      body: [
        'They are checks on what goes into the model and what comes out. They can be simple rules, a classifier or another model.',
        'Every filter errs one way or the other: ==a strict one annoys legitimate people, a loose one lets attacks through==.',
      ],
      tip: 'Tune the threshold with real examples and never rely on a single barrier.',
    },
    approval: {
      name: 'Human approval',
      alt: 'Human in the loop',
      body: [
        'The system stops and asks for permission before certain actions. The design decision is ==when to ask==.',
        'If it asks about everything, people end up accepting without reading. If it never asks, a mistake may be impossible to undo.',
      ],
      tip: 'Ask for approval on what cannot be undone: deleting, paying, publishing or sending.',
    },
  },
};

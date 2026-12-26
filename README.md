# 15 AI concepts you can try

An interactive site that explains 15 AI concepts, each with a short text and a demo. Available in Spanish and English.

**Site:** [Español](https://agonzalezlevio.github.io/ai-concepts/?lang=es) · [English](https://agonzalezlevio.github.io/ai-concepts/?lang=en)

![The site: a machine that writes a sentence one token at a time, with a cat asleep on top](public/og.png)

| Part        | Concepts                                     |
| ----------- | -------------------------------------------- |
| The model   | LLM, token, hallucination                    |
| The context | Context window, embeddings, RAG              |
| The actions | Tool calling, MCP, agent                     |
| The system  | Context engineering, harness, evals          |
| Safety      | Prompt injection, guardrails, human approval |

The demos are simulations with sample data. The only real component is the tokenizer in concept 2. Nothing you type leaves your browser.

## Run it

Built with React, TypeScript and Vite. You need Node.js 22 or later.

```sh
npm install
npm run dev      # start the site locally
npm test         # check translations and demo logic
npm run lint     # look for problems in the code
npm run format   # format the code with Prettier
npm run deploy   # build and publish to GitHub Pages
```

## Structure

```
src/
  art/         SVG illustrations
  components/  page sections, and shared controls in ui/
  data/        parts, concept order, icons and sources
  demos/       one folder per concept: component, texts and logic
  hooks/       progress, current section and switches
  i18n/        page texts, one file per language
  styles/      one file per layer
tests/
```

### Add a concept

1. Add its id and icon in `src/data/outline.ts`, and its source in `src/data/references.ts`.
2. Add its texts in `src/i18n/es.ts` and `src/i18n/en.ts`.
3. Create its folder in `src/demos` and list it in `src/demos/index.ts`.

TypeScript reports an error if a language, a demo, an icon or a source is missing.

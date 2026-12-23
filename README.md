# Phylax Documentation

This repository contains the official documentation for Phylax's products.

## Requirements

- Install Node.js 24.x
- Enable Corepack so the repository uses the pinned pnpm version:

```bash
corepack enable
```

- Install dependencies:

```bash
pnpm install
```

## Documentation Structure

### Credible Layer (`/credible`)

Documentation for Ethereum enforcement through participating builders, assertions, credible-block markers, on-chain guards, and transaction routing. Start Here supports independent assertion authoring and explains the sales engineering support recommended for policy fit and included in the Phylax subscription. Tutorials are optional local learning exercises; advanced authoring and deployment guides support the agreed integration plan. The primary platform and deployment guides use the Ethereum platform explicitly.

### L2 and Sequencer Integrations (`/credible/l2-integrations`)

The separate section preserves sequencer-oriented integration designs, Linea/Besu, OP Stack, enforcement pipelines, and L2 platform workflows. Confirm deployment support and versions before using them. Redirects in `docs.json` preserve the old network-integration page routes.

### Use Cases Book (`/assertions-book`)

A collection of practical assertion examples and patterns that developers can use as a learning resource and inspiration for building their own assertions.
Each example demonstrates real-world patterns and best practices. The book also includes a collection of previous hacks and detailed explanations of how they could have been prevented using assertions.

## Code Snippet Integration

The documentation integrates Use Cases Book code snippets from [`credible-std`](https://github.com/phylaxsystems/credible-std/tree/master/examples/assertions-book) through:

1. Automated GitHub Actions
2. Storage in `/snippets`
3. Mintlify code block references

## Contributing

We welcome contributions to improve our documentation! Here are some ways you can help:

- Add new guides and tutorials
- Improve existing content for clarity
- Add more examples to the Use Cases Book

### How to Contribute

1. Fork the repository
2. Create a new branch for your changes
3. Make your changes:
   - Create or modify `.mdx` files in the appropriate directory
   - If adding new pages, add them to `docs.json` to include them in the navigation
   - For Use Cases Book code snippets, update `credible-std/examples/assertions-book/assertions/src` first, then import them into `/snippets`
4. Test your changes:
   - Run `pnpm test` to check navigation, redirects, preserved section links, MDX accessibility, broken links, and build validation
   - Run `pnpm dev` to preview locally
5. Commit your changes with a clear commit message
6. Push to your fork and create a pull request

## Deployment

Documentation is automatically deployed when changes are pushed to main, compiling all content and integrating code snippets.

## License

This documentation is licensed under the [Creative Commons Attribution 4.0 International License](LICENSE).

## Interactive docs and agent access

The start page offers paths for learning, integration, operations, and agents.
`credible/policy-playground.mdx` is an explanation page with two interactive
teaching models. `credible/docs-for-agents.mdx` is a how-to guide with a bounded
task builder. The existing quickstart remains a local tutorial.

Reusable components live in `snippets/interactive/`. `models.jsx` holds plain
JavaScript used by the UI and tested by Node; Mintlify requires the `.jsx`
extension for imported snippets. Import shared models at the MDX page level
and pass them as props: the snippet compiler does not resolve nested imports.
The playground does not execute Solidity,
connect a wallet, send requests, or establish production protection.

Keep both reading surfaces complete when changing an interaction:

- Put the rule, examples, limits, and next steps in ordinary MDX outside the
  component so they survive Markdown export and work without JavaScript.
- Label inputs and announce changed results. Retain a selectable text fallback
  when clipboard access fails. Check desktop, narrow screens, and keyboard use.
- Update the model tests and the matching static examples together. Keep the
  distinctions between a model prediction, a local test, and live enforcement.
- Use Mintlify's generated `.md`, `llms.txt`, and `llms-full.txt` endpoints;
  do not hand-maintain copies of the documentation. `docs.json` configures the
  context menu and site-wide Markdown instructions.

Run `pnpm test`, then use `pnpm dev` to exercise the start-page selector, all
ownership scenarios, the outflow boundary and invalid-input states, and each
agent task. Test the copy button and its fallback.

Before merging, check a **hosted Mintlify preview**: local `mint dev` does not
serve the generated Markdown endpoints. Verify that `llms.txt` lists both new
pages, their `.md` responses retain the static examples and task table, the
site-wide instructions appear, and the context-menu links work. Repeat those
checks against production after deployment. A local build is not evidence that
these hosted surfaces have deployed.

The design follows [Tempo's documentation](https://tempo.com/docs/) and its
[Markdown maintenance contract](https://github.com/tempoxyz/docs/blob/main/MARKDOWN.md),
using [Mintlify React components](https://www.mintlify.com/docs/customize/react-components),
[Markdown instructions](https://www.mintlify.com/docs/ai/markdown-export#custom-agent-instructions),
and the [contextual menu](https://www.mintlify.com/docs/ai/contextual-menu).

### Complete docs directory

`credible/docs-directory.mdx` provides a filterable directory and a bounded agent
source selector. Its static Markdown directory and the browser data are generated
from the same page titles, descriptions, navigation, and reviewed Diataxis roles.
After adding, moving, or renaming a page, classify it in `scripts/doc-types.json`
and run `pnpm docs:directory`. CI checks for stale output and missing pages.
`qa/docs-coverage.md` inventories every authored page, including compatibility
pages outside the sidebar. `qa/user-stories.md` records interaction and hosted
export verification separately from technical-example evidence.

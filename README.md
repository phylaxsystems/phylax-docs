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

The book separates a guided local tutorial, assertion pattern references, and historical exploit explanations. Pattern references describe configuration, behavior, scenarios, and coverage limits. Case studies explain failure mechanisms and proposed checks; they do not establish that a pinned Phylax replay prevented the historical exploit.

### Place Content by Reader Need

Use the Diátaxis workflow in [AGENTS.md](./AGENTS.md) to classify a page before editing it. Keep the topic-based navigation; the four forms do not require four rigid top-level folders.

| Reader need | Primary form | Where readers find it |
| --- | --- | --- |
| Learn by completing a managed exercise | Tutorial | Start Here → Try a Policy; Use Cases Book → Start Here |
| Complete an integration, development, or operating task | How-to guide | Integrate and Operate; Develop Policies; For Network Operators |
| Look up interfaces, fields, behavior, or constraints | Reference | Reference; Use Cases Book → Policy Patterns and Protocol-specific Policies |
| Understand a model, tradeoff, or failure mechanism | Explanation | How It Works; introductory overviews; Use Cases Book → Attack Case Studies |

Link between forms instead of duplicating procedures. For example, Slack triage leads to the bypass how-to, which links to the Transaction Approvals reference. Keep an existing page's URL and compatibility anchors when improving its navigation placement. Landing pages should group links around reader goals and explain which guide to choose.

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

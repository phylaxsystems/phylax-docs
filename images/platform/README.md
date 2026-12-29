# Platform screenshot sources

## Invalidation details (2026-12-29)

`invalidation-replay.png` and `invalidation-raw-traces.png` are browser captures
of the existing `Views/DebugTraceView / AlertOnlyObserved` Storybook story in
[credible-layer-dapp at 4cfbcb4d63456baf3f7a6def20383d667b33ff50](https://github.com/phylaxsystems/credible-layer-dapp/blob/4cfbcb4d63456baf3f7a6def20383d667b33ff50/packages/components/src/views/debug-trace-view/debug-trace-view.stories.tsx).
They use the story's sample data, not a live transaction. No component or story
source was changed for the captures.

To refresh:

1. Install the dApp workspace dependencies, generate the State Oracle ABI with
   `pnpm sync:state-oracle-abi`, and run `pnpm --filter @phylax-systems/design-tokens build`.
2. Start `pnpm --dir apps/storybook dev` and open
   `/iframe.html?id=views-debugtraceview--alert-only-observed&viewMode=story`.
3. Use the light theme, a 1280 × 1000 viewport, and wait for fonts to load.
4. Capture the initial collapsed view for `invalidation-replay.png`.
5. Expand **Developer Data**, **Raw Transaction Trace**, and **Raw Assertion Trace**.
   Wait for both trace sections to finish opening, then capture the
   **Execution evidence** region for `invalidation-raw-traces.png`.

Check that the outcome reads **Invalidation observed**. Keep the walkthrough's
labels and sample-data captions aligned with the captured version.

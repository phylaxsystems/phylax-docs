# Documentation visual audit implementation

Source: [v4 catalog](https://phylaxsystems.slack.com/files/U0B6E02HZ7G/F0D1V5RC55W/phylax-docs-audit-v4.json), audited revision `288a21f562133015959e1fb1305da431d8691dee`. Current v4 decisions supersede older visual ideas.

This ledger tracks all 131 audited pages and 37 existing media items. The current disposition is 104 changed pages and 27 retained pages. A retained page is an intentional decision, not an unreviewed item. See [the JSON ledger](./docs-visual-audit.json) for each reader question, selected medium, finding IDs, and media disposition.

## Page dispositions

| Audit ID | Page | Disposition | Implementation / retention reason |
| --- | --- | --- | --- |
| DOC-001 | [Using the Use Cases Book](../assertions-book/assertions-book-intro.mdx) | changed | Use the existing four task cards in two columns; remove the duplicate routing table and shorten introductory prose. Keep the deployment boundary visible. |
| DOC-002 | [Aave V3 Assertion Catalog (Experimental)](../assertions-book/assertions/aave-v3-suite.mdx) | changed | Added a two-row production/showcase scope table before detailed collections. |
| DOC-003 | [Anomaly-Gated Policies](../assertions-book/assertions/anomaly-gated-policies.mdx) | retained | Compact reference with code, outcome table, sensitivity table, and testing caveats; no structural defect found. |
| DOC-004 | [Implementation Address Lock](../assertions-book/assertions/ass01-impl-addr-change.mdx) | retained | Short behavior/configuration/scenario reference; scenario table is already scan-friendly. |
| DOC-005 | [Accredited Caller Gate](../assertions-book/assertions/ass04-kyc-whitelist.mdx) | retained | Short reference with a prominent runtime warning and bounded-coverage table. |
| DOC-006 | [Owner and Admin Locks](../assertions-book/assertions/ass05-ownership-change.mdx) | retained | Short reference with clear endpoint-check limitation and scenario table. |
| DOC-007 | [Reserve Product Floor](../assertions-book/assertions/ass06-constant-product.mdx) | retained | Worked numeric scenarios make the product rule easy to verify. |
| DOC-008 | [Lending Health Factor](../assertions-book/assertions/ass07-lending-health-factor.mdx) | retained | Behavior/configuration and failure scenarios are concise; caveat correctly warns about the toy mapping. |
| DOC-009 | [Deposit Supply Delta](../assertions-book/assertions/ass08-sum-of-all-positions.mdx) | retained | Clearly distinguishes the misleading contract name from the actual aggregate check. |
| DOC-010 | [Timelock Activation Bounds](../assertions-book/assertions/ass09-timelock-verification.mdx) | retained | Activation-only behavior and noncoverage are explicit; scenario table is compact. |
| DOC-011 | [Oracle Freshness](../assertions-book/assertions/ass10-oracle-validation.mdx) | changed | Added a compact policy-contract card naming the call-snapshot boundary, seconds-based state, equality rule, legacy-versus-corrected evidence, and freshness noncoverage; preserved the scenario table. |
| DOC-012 | [TWAP Deviation](../assertions-book/assertions/ass11-twap-deviation.mdx) | changed | Relabeled the scenario and reviewed-source sections to separate corrected-adapter acceptance tests from legacy comparison, while preserving the exact scaling caveat. |
| DOC-013 | [Asset and Share Units](../assertions-book/assertions/ass12-erc4626-assets-to-shares.mdx) | retained | Raw-unit limitation is stated before the scenario table and linked to the suitable component. |
| DOC-014 | [Deposit and Withdrawal Share Price](../assertions-book/assertions/ass13-erc4626-deposit-withdraw.mdx) | retained | Formula, zero-supply behavior, and limitations are easy to scan. |
| DOC-015 | [AMM Fee Allowlist](../assertions-book/assertions/ass14-fee-calculations.mdx) | changed | Replaced the vague scenario table with raw fee, configuration result, and explicit unchecked recipient/distribution columns. |
| DOC-016 | [Tick Bounds and Spacing](../assertions-book/assertions/ass15-price-within-ticks.mdx) | changed | Relabeled the scenario and reviewed-source sections to make corrected-adapter acceptance tests distinct from legacy comparison; retained the precise tick-spacing correction prose. |
| DOC-017 | [Liquidation Health Improvement](../assertions-book/assertions/ass16-liquidation-health-factor.mdx) | changed | Relabeled the scenario and reviewed-source sections to distinguish corrected snapshot-aware acceptance tests from legacy comparison; preserved liquidation semantics and limits. |
| DOC-018 | [Paused Balance Bound](../assertions-book/assertions/ass17-panic-state-validation.mdx) | retained | State-transition rule and emergency-mode caveat are concise and correctly bounded. |
| DOC-019 | [Harvest Balance and Share Price](../assertions-book/assertions/ass18-harvest-increases-balance.mdx) | retained | Two-value invariant and loss-policy caveat are presented without duplication. |
| DOC-020 | [Borrowed Supply Bound](../assertions-book/assertions/ass19-tokens-borrowed-invariant.mdx) | retained | Aggregate bound is clearly separated from account solvency. |
| DOC-021 | [ERC-20 Cumulative Outflow Breaker](../assertions-book/assertions/ass20-erc20-drain.mdx) | changed | Added a compact policy-contract card for rolling observation, token units, strict equality semantics, evidence level, and noncoverage; removed repeated setup prose while preserving the scenario table and window warnings. |
| DOC-022 | [Native ETH Outflow](../assertions-book/assertions/ass21-ether-drain.mdx) | changed | Relabeled the scenario and reviewed-source sections to distinguish corrected snapshot-aware acceptance tests from legacy comparison; preserved native custody limits. |
| DOC-023 | [ERC-20 Cumulative Inflow Breaker](../assertions-book/assertions/ass22-erc20-inflow-breaker.mdx) | retained | Configuration, strict-threshold examples, and dispatch testing guidance are already well sequenced. |
| DOC-024 | [In-Transaction Oracle Changes](../assertions-book/assertions/ass28-intra-tx-oracle-deviation.mdx) | retained | Scenario table directly communicates restoration and zero-baseline edge cases. |
| DOC-025 | [Balancer Vault Outflow Breaker](../assertions-book/assertions/balancer-outflow.mdx) | retained | Constructor signature, bounds, scenarios, operational fit, and test limitation are compact. |
| DOC-026 | [Flow-Limit and Anomaly-Gated Policies](../assertions-book/assertions/circuit-breakers.mdx) | changed | Replaced the four-row choice table with a responsive two-column CardGroup; retained every mechanism, observation, example, and link. |
| DOC-027 | [Optimism FMA Catalog](../assertions-book/assertions/optimism-fma-suite.mdx) | changed | Replaced three repeated collection prose blocks with one canonical matrix mapping each collection to its implementation, FMA source, checks, and risk context; retained the moving-fork/non-prevention warning. |
| DOC-028 | [outflowRate and inflowRate](../assertions-book/assertions/rate-of-change-circuit-breakers.mdx) | changed | Replaced the five-column calculation table with two responsive Cards for equality and strict-breach cases. Preserved every formula, unit, threshold comparison, first-breach timing, and non-runtime-result caveat. |
| DOC-029 | [Reusable Patterns](../assertions-book/assertions/reusable-patterns.mdx) | changed | Added a seven-pattern boundary/decision comparison and the compact policy-contract pilot card; retained all pattern-specific worked examples, source links and limits. |
| DOC-030 | [Test the Limits of an Ownership Policy](../assertions-book/assertions/run-an-example.mdx) | changed | Wrapped the three existing stages in native Mintlify Steps with explicit legacy-compatible ids; preserved all commands, Solidity, expected result, and caveats byte-for-byte. |
| DOC-031 | [Assertion Pattern Catalog](../assertions-book/assertions/use-cases-index.mdx) | changed | Replaced the four-column table with responsive two-column Cards. Retained each boundary, evidence limitation, and destination link while removing row-scanning friction on mobile. |
| DOC-032 | [ERC-4626 Policies](../assertions-book/assertions/vault-policies.mdx) | retained | Composed policy reference already uses configuration, scenario, and component tables appropriately. |
| DOC-033 | [Abracadabra GMX V2 Order Accounting](../assertions-book/previous-hacks/abracadabra-gmx-v2-exploit.mdx) | changed | Added a source-specific causal flow separating stored order value from held/recoverable collateral, with the proposed independent-reader comparison clearly labeled. |
| DOC-034 | [Abracadabra Cook Solvency Flag](../assertions-book/previous-hacks/abracadabra-hack-3.mdx) | changed | Added a source-specific historical trace and separate proposed-control boundary. |
| DOC-035 | [Abracadabra Debt-Share Rounding](../assertions-book/previous-hacks/abracadabra-rounding-error.mdx) | changed | Added a numeric rounding flow with the affected state and a distinct defensive check. |
| DOC-036 | [Balancer V2 Stable Pool Rate Manipulation](../assertions-book/previous-hacks/balancer-v2-stable-rate-exploit.mdx) | changed | Added a named historical accounting flow and separate invariant-check boundary. |
| DOC-037 | [Bunni Withdrawal Rounding](../assertions-book/previous-hacks/bunni-xyz-rounding-error.mdx) | changed | Added a source-specific rounding/state flow and proposed-check boundary. |
| DOC-038 | [Bybit Safe Wallet Compromise](../assertions-book/previous-hacks/bybit-safe-ui.mdx) | changed | Retained sequence diagram because signer/UI/proxy/target ordering is the key idea. Added Mermaid mobile wrapping and shortened participant/message labels to prevent hyphenated actor text while preserving the delegatecall and replacement-code sequence. |
| DOC-039 | [Compound Reward Accrual Upgrade Bug](../assertions-book/previous-hacks/compound-upgrade-bug.mdx) | changed | Added an upgrade-to-state-impact flow followed by a proposed implementation-lock boundary. |
| DOC-040 | [Cream Vault-Share Valuation](../assertions-book/previous-hacks/cream-finance-2.mdx) | changed | Added named historical state transitions and a separate proposed accounting/oracle control. |
| DOC-041 | [Drift Admin Takeover](../assertions-book/previous-hacks/drift-security-council-takeover.mdx) | changed | Added a compact control/boundary/noncoverage matrix for admin role, high-impact selectors, and admin outflow. |
| DOC-042 | [Euler Donation and Account Health](../assertions-book/previous-hacks/euler-finance-donation-hack.mdx) | changed | Added a named historical donation/accounting flow and separate proposed invariant boundary. |
| DOC-043 | [First-Depositor Share Inflation](../assertions-book/previous-hacks/first-depositor.mdx) | retained | Historical mechanism is explained with a precise four-step worked example and a bounded assertion example. |
| DOC-044 | [GMX V1 AUM Manipulation](../assertions-book/previous-hacks/gma-aum-jul25-hack.mdx) | changed | Replaced the code screenshot with a semantic global-short state/AUM contribution table and retained the proposed-not-measured caveat. |
| DOC-045 | [Radiant Capital Ownership Takeover](../assertions-book/previous-hacks/hack1-radiant-capital.mdx) | changed | Added a named historical sequence with a separate proposed check boundary. |
| DOC-046 | [Vestra DAO Repeated Unstake](../assertions-book/previous-hacks/hack2-vestra-dao.mdx) | changed | Added a participant/state flow separating governance action, execution, and proposed guard. |
| DOC-047 | [KelpDAO / rsETH LayerZero Configuration Incident](../assertions-book/previous-hacks/kelpdao-rseth-layerzero-configuration.mdx) | changed | Added a control/boundary/noncoverage matrix for cross-chain inflow, backing/supply, and message-security configuration. |
| DOC-048 | [KiloEx Forwarder and Price Manipulation](../assertions-book/previous-hacks/kiloex-price-manipulation-hack.mdx) | changed | Added named price/position/liquidation states and a separate proposed oracle-boundary control. |
| DOC-049 | [Hack Case Studies](../assertions-book/previous-hacks/prev-hacks-index.mdx) | changed | Added a compact domain-to-case table with mechanism cues before the detailed anchors, making the historical chooser scannable while retaining local evidence boundaries and links. |
| DOC-050 | [UxLink Multisig Compromise](../assertions-book/previous-hacks/uxlink-multisig-hack.mdx) | changed | Added a participant sequence for signer, multisig UI, and execution, with a separate proposed control boundary. |
| DOC-051 | [Vicuna LP Token Valuation](../assertions-book/previous-hacks/vicuna-finance-hack.mdx) | changed | Added named historical state transitions and a separate proposed accounting guard. |
| DOC-052 | [Visor Unbacked Share Minting](../assertions-book/previous-hacks/visor-finance-unrestricted-mint.mdx) | changed | Added a named mint/supply/ownership flow and separated proposed supply-bound control. |
| DOC-053 | [Create a Policy Project with an AI Agent](../credible/agentic-pcl-create-project.mdx) | changed | Use six native Steps with explicit published IDs; group the policy review into four labeled bullets and separate new/existing project chain choices. Preserve every prompt, command and project tree; keep review and deployment caveats visible. |
| DOC-054 | [Deploy Policies with an AI Agent](../credible/agentic-pcl-deploy.mdx) | changed | Condense dry-run evidence into a short boundary statement and two-column checklist. Keep authentication, chain state, authority, activation, and route verification separate. |
| DOC-055 | [Build and Manage Policies with AI](../credible/agentic-pcl.mdx) | changed | Use one compact two-card workflow chooser with exact skill names; remove duplicate destination cards and redundant setup prose. Keep prompts, pinned install commands, authentication and approval requirements. |
| DOC-056 | [How to Prepare a Policy Release](../credible/apply-assertions.mdx) | changed | Place the pending-release sequence before the numbered steps; shorten labels and configure compact actor spacing for mobile. Preserve exact commands, full replacement-set semantics, and delayed activation. |
| DOC-057 | [How to Approve a Transaction Bypass](../credible/approve-transaction-bypass.mdx) | changed | Use native Frames for the real unavailable/available UI captures. Remove duplicate crop markup and full-size links; preserve exact matching, reusable approval, Safe and revocation guidance. |
| DOC-058 | [Ethereum Architecture](../credible/architecture-overview.mdx) | changed | Split candidate evaluation and onchain guard decisions into two focused flowcharts with shorter labels for mobile reading; replace the duplicate reporting diagram with a short explanation and use cards for the three integration paths. |
| DOC-059 | [Assertion Data Availability](../credible/assertion-da.mdx) | changed | replace the two wide sequences with compact registration and preparation flowcharts after rendered mobile QA exposed tiny labels; preserve hash, event, assignment, and store semantics |
| DOC-060 | [Assertion Enforcer](../credible/assertion-enforcer.mdx) | changed | Split the oversized diagram into simulation/snapshots and assertion-evaluation views; replace repeated step prose and resource paragraphs with a control/evidence table, preserving old anchors. |
| DOC-061 | [Assertions Overview](../credible/assertions-overview.mdx) | retained | Concepts, lifecycle, constraints, and next steps were accurate and already structured with headings, a warning, and related cards. |
| DOC-062 | [Assign a protocol manager](../credible/assign-protocol-manager.mdx) | changed | Replace the numbered cropped capture with one native Frame and a semantic caption. Preserve independent-manager, signing, address verification, and recovery requirements. |
| DOC-063 | [Availability and Recovery](../credible/availability-and-denial-of-service.mdx) | changed | retain flowchart; explicit non-guarantee sentence prevents the visual from overstating recovery |
| DOC-064 | [How to Review Backtesting Results](../credible/backtesting.mdx) | changed | Use three native Frames and concise captions instead of crop overlays. Preserve the zero-exercised-assertions warning and the separate incomplete findings run. |
| DOC-065 | [Cheatcodes](../credible/cheatcodes-overview.mdx) | changed | Linked snapshot read guidance to the canonical call-frame timeline; kept API purpose, compatibility and local read rules. |
| DOC-066 | [Cheatcodes API Reference](../credible/cheatcodes-reference.mdx) | retained | Large API reference already uses stable section and signature patterns; an added orientation banner would be cosmetic. |
| DOC-067 | [CI/CD Integration](../credible/ci-cd-integration.mdx) | changed | Remove the duplicated command column from the profile chooser; retain every exact executable command below it. |
| DOC-068 | [pcl CLI Reference](../credible/cli-reference.mdx) | changed | Removed the duplicated bullet; command tables, options, examples, and caveats are unchanged. |
| DOC-069 | [Installation](../credible/credible-install.mdx) | changed | Use compact horizontal next-task Cards. Retain the native alternative Tabs, exact commands, platform/version details, and legacy IDs. |
| DOC-070 | [Credible Layer Overview](../credible/credible-introduction.mdx) | changed | Use compact horizontal task Cards; retain the concise task-first introduction and policy-goal table. |
| DOC-071 | [Credible Layer Contracts](../credible/credible-layer-contracts.mdx) | changed | Added the R2-002 CredibleProxy queued-call conditional outcome table and linked it to transaction-experience#pending-excluded-and-reverted; retained source revisions, deployment provenance, and deferred-call caveats. |
| DOC-072 | [How Ethereum Enforcement Works](../credible/credible-layer-overview.mdx) | changed | Use compact horizontal conceptual Cards; retain distinct policy, candidate-check, and execution-gate roles and local caveats. |
| DOC-073 | [credible-std Library](../credible/credible-std-overview.mdx) | retained | The opening already links to the cheatcodes and testing references; an additional orientation banner would repeat those links. |
| DOC-074 | [Security Posture in the Explorer](../credible/dapp-explorer.mdx) | changed | Replace the cropped numbered screenshot with a native Frame and field labels that can be read without matching numbers. Preserve the optional video. |
| DOC-075 | [How to Plan an Ethereum Integration](../credible/dapp-integration.mdx) | changed | Replace the authority-lane diagram with a two-column owner/evidence table. Keep the combined rollout boundary and submission-route checklist explicit. |
| DOC-076 | [Platform Overview](../credible/dapp-overview.mdx) | changed | Remove redundant introductory prose and numbered overlays. Use a native Frame, semantic field/check legend, and compact horizontal task Cards. |
| DOC-077 | [Review and Deploy Policies](../credible/deploy-assertions-dapp.mdx) | changed | Retain the native verification Frame and field/action table; remove its redundant full-size link because the Frame has native image expansion. |
| DOC-078 | [Development Effort](../credible/development-effort.mdx) | changed | Replaced repeated defined/not-defined subsections with one two-row policy-requirements table; retained testing and integration caveats. |
| DOC-079 | [For Ethereum Builders](../credible/ethereum-builder-integration.mdx) | changed | replace wide sequences with two compact flowcharts after rendered mobile QA exposed tiny labels; keep the distinction explicit in adjacent prose |
| DOC-080 | [Prepare for Your Integration](../credible/evaluate-credible-layer.mdx) | changed | Replace numbered merged headings with direct section names and preserve aliases. Tighten the six-field preparation table and readiness prose. |
| DOC-081 | [Local Testing vs. Enforcement](../credible/execution-model.mdx) | changed | Reflow production and local execution diagrams vertically, distinguish trigger/no-trigger and local assertion consumption, and remove redundant step retelling; preserve the old mental-model anchor. |
| DOC-082 | [Common Questions](../credible/faq.mdx) | changed | Use compact horizontal task Cards. Retain separate question Accordions, canonical links, critical prerequisites, and legacy IDs. |
| DOC-083 | [Fuzz Testing](../credible/fuzz-testing.mdx) | changed | Converted the three recommendations into a scannable list and made the need for violation/exception tests explicit. |
| DOC-084 | [Glossary](../credible/glossary.mdx) | changed | Converted the terminology table into a preferred-term/alias index while retaining canonical definitions and anchors below. |
| DOC-085 | [How to Integrate Risk Signals](../credible/integrate-risk-signals.mdx) | changed | Replace the four-column failure table with six independent operator Accordions. Keep activation prerequisites visible and exact code untouched; configure compact sequence spacing and wrapping. |
| DOC-086 | [Interface Overview](../credible/interfaces-overview.mdx) | changed | Split artifact/authority, optional risk input, and runtime guard maps; retain responsibility table and clarify that these are independent boundaries rather than one mandatory pipeline. |
| DOC-087 | [How to Investigate an Invalidation](../credible/investigate-rejected-transaction.mdx) | changed | Use a native event-list Frame with category names in its adjacent table. Preserve the distinction between blocked, alert-only, and simulated results. |
| DOC-088 | [Linea / Besu Integration](../credible/l2-integrations/architecture-linea.mdx) | changed | Separate candidate/result flow from artifact/assignment preparation and trim repeated pipeline introduction, preserving source-specific integration constraints. |
| DOC-089 | [OP Stack Integration Planning](../credible/l2-integrations/architecture-op-stack.mdx) | retained | Already a short compatibility bridge with one warning, canonical planning link and preserved bookmarks. |
| DOC-090 | [How to Verify an L2 Protocol Manually](../credible/l2-integrations/manual-verification.mdx) | changed | Use four native Steps and an evidence request table. Highlight that codebase access alone does not establish policy authority. Retain permission, delay, recovery and sequencer-coverage distinctions. |
| DOC-091 | [How to Plan an L2 Integration](../credible/l2-integrations/network-integration.mdx) | changed | Split source policy/inclusion and enforcement-data diagrams; replace integration-surface prose with shared dependency/evidence table plus source coverage matrix. Preserve forced-inclusion, timeout and operational rules. |
| DOC-092 | [L2 and Sequencer Integrations](../credible/l2-integrations/overview.mdx) | changed | Use two compact card groups for planning and network designs; promote the existing support qualification into a Note. Retain the sequencer trust, inclusion-path, manual-authorization and Ethereum distinctions. |
| DOC-093 | [L2 Platform and Compatibility Notes](../credible/l2-integrations/platform-and-compatibility.mdx) | changed | Replace the compatibility paragraph with a two-row table and runtime-revision Note. Preserve platform commands and require confirmation of the accepted assertion specification, runtime revision, precompiles and triggers before deployment. |
| DOC-094 | [Sequencer Enforcement Pipelines](../credible/l2-integrations/validation-pipeline.mdx) | changed | split the wide combined diagram into separate synchronous and speculative flowcharts; remove disconnected note and state ownership in prose |
| DOC-095 | [Managing Policy Deployments](../credible/managing-policy-deployments.mdx) | changed | Reduce authority and timing references to two columns while preserving the independent controls and the State Oracle delay. |
| DOC-096 | [Inspect, replace, or remove a release](../credible/managing-your-circuit-breakers.mdx) | changed | Replace crop overlays with native Frames and concise captions; preserve replacement/removal, activation, and reduced-protection requirements. |
| DOC-097 | [Policy Control and Decentralization](../credible/neutrality.mdx) | changed | Replaced the opening with a compact role/responsibility table and retained the explicit Ethereum-consensus separation sentence; prose remains the authority for liveness and exit caveats. |
| DOC-098 | [Run an Example Policy Locally](../credible/pcl-quickstart.mdx) | changed | Use four native Steps with explicit IDs and heading titles, then next-task cards; preserve commands, expected test outcomes and what the tutorial does not verify. |
| DOC-099 | [PhEVM](../credible/phevm.mdx) | changed | Linked the four state-access boundaries to the canonical snapshot timeline instead of adding a duplicate diagram. |
| DOC-100 | [Policy Design and Coverage](../credible/policy-design.mdx) | changed | Add an exact 100/80/20 repayment SVG and equivalent semantic table; add independent 1/3-unit remaining-allowance cases; consolidate calibration evidence into one checklist. |
| DOC-101 | [What Policies Can Check](../credible/policy-inputs-and-coverage.mdx) | changed | retain grouped edge cases; essential coverage rules remain visible outside collapsible content |
| DOC-102 | [How to Transfer or Recover a Protocol Manager](../credible/recover-protocol-manager.mdx) | changed | Reduce the branching diagram to signer availability and transfer/recovery routes. Keep all full procedures, guardian checks, cooldown, and chain/platform agreement below. |
| DOC-103 | [Risk Signals API Reference](../credible/risk-signals-api.mdx) | changed | retain compact API-oriented presentation; diagrams would duplicate schemas |
| DOC-104 | [Risk Signals Runtime Reference](../credible/risk-signals-reference.mdx) | changed | Collapse optional encoding and reader-health examples; keep the lookup interpretation decision diagram visible and retain exact schema and freshness semantics. |
| DOC-105 | [Risk Signals](../credible/risk-signals.mdx) | changed | Use four independent use-case accordions and shorter introductory/interface prose; keep snapshot, synchronization and freshness explanations visible. |
| DOC-106 | [How to Set Up Notifications](../credible/setting-up-alerting.mdx) | changed | Replace custom crop overlays with native Frames and short task captions. Retain the four existing Slack example Tabs and full-context source images. |
| DOC-107 | [Should you use Phylax?](../credible/should-you-use-phylax.mdx) | changed | Shorten repeated explanations, compare responsibilities in a two-column table, and expose live-protection evidence beside a compact next-task card. Preserve the existing contract compatibility table, timings, authority limits, routing, fallback and evidence distinctions. |
| DOC-108 | [System Requirements](../credible/system-requirements.mdx) | changed | Consolidated Production Guidance and CPU/RAM/storage/network prose into one workload-driver/measurement table while retaining embedded-versus-sidecar, State Oracle and Linea requirements. |
| DOC-109 | [Test a Policy’s Allowed and Rejected Cases](../credible/test-policy-behavior.mdx) | changed | Reduce the outcome table to two columns while keeping observed test results separate from predicted governance behavior. |
| DOC-110 | [How to Test a Safe Integration](../credible/test-safe-integration.mdx) | changed | Reduce the six-party sequence to three meaningful roles with compact spacing. Keep exclusion, selection, guard/protocol revert, and timeout distinctions explicit. |
| DOC-111 | [How to Test Assertions](../credible/testing-assertions.mdx) | changed | Use compact horizontal related-task Cards. Preserve the tutorial, command examples, fixture boundaries, and expected results. |
| DOC-112 | [How to Test the Credible Block Guard](../credible/testing-credible-block-guard.mdx) | changed | Added one sentence framing the table as the fixture's four required checks; commands and expected results remain unchanged. |
| DOC-113 | [How to Plan Testing Before Your Protocol Opts Into Ethereum Enforcement](../credible/testing-strategy.mdx) | changed | Replace the duplicate six-node ladder diagram with six native Steps carrying the existing anchors and headings. Keep all readiness checks, recovery cases and backtest limitations. |
| DOC-114 | [Transaction Approvals](../credible/transaction-approvals.mdx) | changed | Simplify state labels and move renewal/reuse detail into adjacent prose. Reduce evidence lookup to two columns while preserving approval existence versus settlement. |
| DOC-115 | [Transaction Outcomes and Retries](../credible/transaction-experience.mdx) | changed | Linked the successful-receipt row to the CredibleProxy queued-call exception and requires resulting-state verification; kept distinct gas, correlation, fee and Alerting qualifications. |
| DOC-116 | [How to Triage Invalidations in Slack with Phai](../credible/triage-invalidations-in-slack.mdx) | changed | Retain the four existing tabbed split captures and full-size links as required by R3-003; replace repeated evidence definitions with a link to the investigation guide, preserving the local outcome examples. |
| DOC-117 | [Triggers](../credible/triggers.mdx) | changed | replace the dense four-column table with four labeled accordions; each keeps the exact trigger identifier, scope, and example link readable on mobile |
| DOC-118 | [Troubleshooting](../credible/troubleshooting.mdx) | changed | Reduce the quick-reference table to symptom/first-check and repair the vmprank fragment so the existing deep link opens its Accordion. |
| DOC-119 | [Trust Model](../credible/trust-model.mdx) | changed | split and compact the authority graph into control-plane and execution-plane diagrams after rendered mobile QA; full role table remains the authoritative searchable specification |
| DOC-120 | [How to Upgrade Protected Contracts](../credible/upgrade-protected-contracts.mdx) | changed | Replace the six-party sequence with a four-step vertical maintenance flow. Preserve effective policy changes, administrator authority, reduced protection, and rollback restoration. |
| DOC-121 | [Call Frame Context](../credible/use-case-mappings/call-frame-context.mdx) | changed | retain sequence plus compact boundary table; the adjacent caveat clarifies snapshots are not callbacks |
| DOC-122 | [Function Call Inputs](../credible/use-case-mappings/function-call-inputs.mdx) | retained | The page already has a concise status line followed by API, tested example, and coverage sections; wrapping it in a callout would be cosmetic. |
| DOC-123 | [Transaction Data APIs](../credible/use-case-mappings/intro-use-case-mapping.mdx) | retained | The page already had a compact need-to-reference table and clear scope; additional decoration would increase scanning cost. |
| DOC-124 | [Modified Key Discovery](../credible/use-case-mappings/modified-keys.mdx) | changed | Linked transaction-wide mapping diffs to the canonical snapshot timeline while preserving the API, example and discovery limitations. |
| DOC-125 | [Read Logs](../credible/use-case-mappings/read-logs.mdx) | retained | The page already has a concise status line followed by API, tested example, and coverage sections; wrapping it in a callout would be cosmetic. |
| DOC-126 | [State Change Tracking](../credible/use-case-mappings/state-changes.mdx) | retained | The evidence boundary is concise and immediately followed by the API section and worked table. |
| DOC-127 | [Storage Lookup](../credible/use-case-mappings/storage-lookups.mdx) | retained | The specification and evidence boundary is concise and immediately followed by the API section. |
| DOC-128 | [Use the Phylax Platform](../credible/use-the-platform.mdx) | changed | Use seven native Steps with legacy IDs and heading titles; surface authorization and Alerting boundaries in Notes and retain the dashboard handoff. |
| DOC-129 | [Check a Protocol’s Protection](../credible/verify-protection.mdx) | changed | Use four native Steps, a compact Alerting/Enforcement comparison, and labeled Ethereum/L2 checks. Surface the Active-badge limitation while retaining scope, evidence and authority requirements. |
| DOC-130 | [Work with Phylax](../credible/work-with-phylax.mdx) | changed | Use four engagement Steps and one compact responsibility table; remove repeated process prose while keeping Alerting, authorization and recovery ownership visible. |
| DOC-131 | [How to Write Your Own Policies](../credible/writing-your-own-policies.mdx) | changed | Use native next-task cards after the authoring procedure; retain exact code, local test caveats and legacy headings. |

## Mintlify component and concision pass

Twenty pages now use native components chosen for their reading task: Cards/Columns for routing, Steps for procedures, Tabs for alternatives, Accordions for independent reference questions, and a Frame for the deployment capture. The introduction and enforcement overview are shorter; the FAQ links to canonical explanations. Required prerequisites, authority boundaries and recovery warnings remain visible.

Against `581bdcce59560d78791d9b481a08e35ee42c5282`, prose across these pages fell from **20,414 to 18,727 words**: **1,687 words removed (8.3%)**. This count includes collapsed content and component titles/captions, and excludes frontmatter, fenced code, URLs and markup. Collapsing text is not counted as removing it. Individual counts and decisions are in the JSON ledger.

Component choices follow Mintlify's [Cards](https://www.mintlify.com/docs/components/cards), [Steps](https://www.mintlify.com/docs/components/steps), [Tabs](https://www.mintlify.com/docs/components/tabs), [Accordions](https://www.mintlify.com/docs/components/accordions), and [Frames](https://www.mintlify.com/docs/components/frames) documentation. The source remains semantic MDX with copyable code. Mintlify documents [Markdown export](https://www.mintlify.com/docs/ai/markdown-export), but local `.md` routes returned 404; actual export output was not verified.

## Readability review of every PR item

Reviewed all **95 PR items**: 91 MDX pages, the repayment SVG, both audit files and `.mintignore`. The JSON ledger records each item, its reviewed additions, and an explicit revise/retain decision. **39 pages received further edits**.

This pass removes screenshot crop overlays and numbered markers in favor of native Frames and semantic captions; narrows dense tables; uses responsive Cards for the pattern chooser and rate calculations; and splits or simplifies the busiest diagrams. Sequence spacing and wrapping are verified in the actual renderer. For example, mobile label sizes on the release and Safe sequences increased from about 8px to 13–14px.

Against `665a1010a0aaf1c0885af14e380dc44c03460d5e`, prose on these revised pages falls from **31,004 to 30,513 words**: **491 words removed (1.6%)**, using the same inclusive method above. This is a layout and readability pass, not a measured claim of a tenfold improvement.

## Review of previously unchanged pages

The live PR inventory at `8fba8afcd53eb6251005cca1445f62038adc3d21` left **40 published pages** unchanged. All 40 received task, repetition, component-choice and rendered-layout reviews: **13 revised, 27 retained**. The 25 shared code snippets remain unchanged. The PR now changes **104 of the 131 audited pages**.

- Agent onboarding, manual L2 registration, protection verification and the ownership-policy tutorial use native Steps with their published fragment IDs.
- Agent workflows, L2 destinations and circuit-breaker choices use responsive Cards; the protocol decision guide is shorter and exposes protection evidence without an extra accordion.
- Neutrality and runtime compatibility use compact tables. Fuzz recommendations are easier to scan; duplicate CLI guidance is removed; the guard fixture's expected checks are explicit.
- Short numeric examples and exact API references retain their existing structures. Each page's Diataxis form, finding, decision, preservation checks and render result is recorded in `untouched_pages_pass` in the JSON ledger.

The 13 revised pages decrease from **8,024 to 7,577 prose words: 447 removed (5.6%)**. Counts include collapsed content, as in the earlier passes. The 40 reviewed routes all render at desktop and mobile widths; focused mobile checks caught and replaced a cramped checklist table with labeled bullets. Independent peer review checked all 13 edits for factual, code and fragment regressions.

## Rendering acceptance checks

- [x] Compile all 131 audited pages and run the installed official strict prebuild with the downloaded client.
- [x] Render all 131 audited published routes at 1280–1440px desktop and 390px mobile across the two readability passes (91 previously changed + 40 previously unchanged).
- [x] Inspect focused diagram/table/screenshot changes; fix tiny sequence labels, dense responsibility maps and custom screenshot overlays.
- [x] Exercise native image expansion on the platform overview; retain previous Step/Tab/Accordion/code-copy interaction evidence.
- [x] Recheck code preservation and legacy fragment compatibility, including IDs on native components.
- [ ] Run the normal `pnpm validate` successfully and confirm a hosted preview. The CLI fails during its network/update check before validation.
- [ ] Confirm Card icons load in a hosted/network-enabled preview; their masks are blank locally.
- [ ] Complete every diagram's all-theme accessibility-tree and screen-reader acceptance.
- [ ] Exercise every image/tab/video interaction, including optional video playback.

## Scope and implementation choices

- Use flowcharts for branching decisions and component/data boundaries, sequences for interactions over time, and a state diagram for approval lifetime.
- Keep exact comparisons, units, scenarios and evidence in semantic tables. Keep copyable source code and imported snippets intact.
- Use real existing UI captures in native Frames with semantic captions and native expansion; preserve the existing tabbed Slack examples. No invented UI or AI-generated illustration was needed.
- Keep the tabbed Slack examples (R3-003) and six-row storage history table (R3-004); do not duplicate them as new visuals.
- Preserve old heading anchors when converting prose sections to tables.

## Consolidation and follow-up findings

| ID | Finding | Source disposition |
| --- | --- | --- |
| REP-01 | Builder checks, markers, guards and routing | Architecture owns the enforcement diagrams under the v4 placement decision; introduction now links to the mechanics. Overview, trust and FAQ keep short scope qualifications. |
| REP-02 | Engagement, preparation and responsibilities | Introduction links the engagement owner; evaluation uses an intake table and development effort uses dependency rows. Work with Phylax remains the responsibility owner. |
| REP-03 | Availability, fallback and restoring access | Availability owns the recovery decision tree and authority/consequence table. Guard-specific timing and reduced-protection warnings remain local. |
| REP-04 | Authority, signing and guard control | Trust owns the conceptual authority map; policy management keeps signer workflow and contracts keep exact methods and timing. |
| REP-05 | Signal publication, snapshots and freshness | Risk Signals keeps the concept diagrams; tutorial, API and reference retain their distinct implementation and schema roles. Repeated generic enforcement/gas explanation links to architecture. |
| REP-06 | Snapshot vocabulary and read boundaries | Call-frame context owns the v4 snapshot timeline. PhEVM and Cheatcodes link to it; exact API guidance and affected-code warnings remain local. |
| REP-07 | L2 resource controls and source coverage | Network integration now separates source coverage from execution and has one dependency/evidence table. Enforcer owns resource controls; Linea and validation retain client-specific order and exceptions. |
| REP-08 | Within-page glossary and resource repetition | Glossary now indexes distinct concepts without repeating definitions; requirements uses a workload-driver/measurement table and preserves resource anchors. |
| REP-09 | Platform release lifecycle and authentication | Release preparation has a compact CLI-to-review sequence; deployment and dashboard retain task-specific UI steps. Agent deployment adds the dry-run evidence boundary rather than a second lifecycle. |
| REP-10 | Testing and readiness | Testing Strategy owns the six-stage readiness ladder as native Steps. Individual fixture, guard, Safe, fuzz and quickstart pages retain their unique commands and expected results. |
| REP-11 | Authority and protocol manager | Policy-management authority table is the shared reference; recovery and upgrade flows retain effective-delay and reduced-protection conditions. |
| REP-12 | Invalidation investigation and response | Investigation owns the common evidence vocabulary. Backtesting and Slack now link it while retaining historical-run and notification-specific instructions. |
| REP-13 | Use-case mapping and snapshot boundaries | Reference headings, signatures and examples are retained. The modified-keys page now links transaction boundaries to the canonical call-frame timeline. |
| REP-14 | Risk Signals integration and API semantics | Tutorial uses six independent operator-failure Accordions; API/reference preserve exact schemas, compatibility, nonce and retry rules and their cross-links. |
| REP-15 | Alerting and platform operations | Notification setup retains the integration-specific walkthrough; operations links the dashboard and Slack triage links investigation instead of repeating its evidence definitions. |
| REP-16 | Assertion pattern template structure | Assertion reference structure is intentionally retained. The three-page contract-card pilot and compact chooser improve comparison without repeating a new schema on every page. |
| REP-17 | Historical case-study narrative | Case-study structure and sourced mechanisms are retained. Causal figures show individual mechanisms; Drift/Kelp use control matrices; the index has one domain chooser. |
| REP-18 | ERC-4626/share-price and flow warnings | Existing vault policy code, configuration, zero-supply/share-price limitations and scenarios already cover the requested distinctions. Specific ERC-4626 examples retain local selectors, units and links; no extra duplicate visual. |
| REP-19 | Snapshot/fork binding limitation | Five corrected-adapter scenario/source headings are explicit and preserve old anchors. Exact imported-source defects and local snapshot warnings remain visible; shared boundary guidance is linked. |
| R2-001 | Reflow five diagrams whose labels shrink in the page | Source reflows/splits and actual desktop/mobile render checks cover the affected pages. Narrow-screen sequence sizing and long labels were further improved in this pass; all-theme and screen-reader acceptance remains separate. |
| R2-002 | Call out the queued-call success-without-state-change trap | CredibleProxy has a conditional outcome table with no-ETH, event, no-state-effect and resubmitter constraints; the transaction outcome guide links the exception. |
| R2-003 | Make the deployment dry-run boundary explicit | Agent deployment has a compact local-only boundary statement and evidence checklist; authentication, authority, activation and route verification remain explicit. |
| R2-004 | Give every existing Mermaid a diagram-specific accessible name | All 50 current Mermaid blocks have diagram-specific fence titles, accTitle and accDescr. Full accessibility-tree and screen-reader acceptance remains open. |
| R2-005 | Expose the integration authority and submission-route handoff | An owner/evidence table, submission-route table and rollout checklist expose distinct managers, administrators, submitters and recovery owners. |
| R2-006 | Separate approval existence from transaction settlement | Transaction Approvals separates submission, registry state and settlement in an evidence table. Its state diagram shows approval lifetime; adjacent prose explains renewal and reuse. |
| R2-007 | Turn risk-signal publication failures into an operator decision table | Risk Signals tutorial uses six independent operator-failure Accordions with evidence and action; exact nonce/schema/retry rules stay in the API reference. |
| R2-008 | Pilot a normalized agent-readable assertion contract card | Contract-card pilot added to reusable patterns, oracle validation and ERC-20 drain. Each preserves local units, equality, evidence and noncoverage. |
| R2-009 | Turn the pattern chooser into an operation-and-boundary decision matrix | Catalog uses four responsive starting-point Cards with operation, boundary, evidence limit and reference link. |
| R2-010 | Give multi-pattern historical pages an invariant-to-control matrix | Drift and Kelp use distinct invariant/control/noncoverage matrices with incident facts, source links and evidence limits retained. |
| R3-001 | Label corrected acceptance scenarios separately from imported legacy code | Five corrected-adapter acceptance-test and legacy-source headings relabeled with old fragment aliases retained; imported source is unchanged. |
| R3-002 | Add one worked rate calculation that separates context from dispatch | Two responsive calculation Cards show fixed context, three buckets, elapsed time, integer arithmetic, first strict breach and mean/peak distinction. Formula-only results and the hypothetical retained-state case remain labeled. |
| R3-003 | Retain the existing tabbed Slack examples; withdraw mandatory two-column layout | Existing four tabbed Slack examples and full-size links retained. No mandatory two-column replacement. |
| R3-004 | Make the state-change timeline optional; retain the precise history table | Existing six-row storage-history table retained. No redundant state timeline. |

## Verification record

- Passed: 30/30 repository Node tests; compilation of all 131 audited pages; all 50 Mermaid blocks parsed with Mermaid 13.0.0 in the prior pass and unchanged in this pass; media-alt checks on 133 MDX files; internal links; `git diff --check`.
- Passed separately: installed official Mintlify `prebuild(..., {strict: true})` with downloaded client 0.0.4620. A QA-only launcher serves the official renderer without the failing CLI update check; no repository dependencies changed.
- Rendered: all 131 audited MDX routes at desktop and mobile widths across the two readability passes. Focused checks include compact sequences, native Frames, narrow tables, representative dark-theme diagrams, and native component interactions. See the JSON verification record for scope and limitations.
- Preserved: non-Mermaid code-fence contents (allowing component indentation), imported snippets, executable fixtures, dependency manifests, and site navigation.
- Normal command limitation: `pnpm test` passes Node, media-alt and link stages, then its final Mint validate stage fails with `The onCancel handler was attached after the promise settled`. This command is not reported as passing.
- Preview limitations: Card icon masks are blank locally, hosted rendering remains unverified, and local Markdown export routes return 404. Palette contrast and the pre-existing pnpm-setting advisories remain.
- Remaining acceptance: all-theme/accessibility-tree/screen-reader coverage and complete screenshot/tab/video interactions. Keep the PR in draft while these and hosted validation remain open.

## Repetition and concision pass

Baseline: `7abf825046db12452904fec19bdefea1145d3ce7`. Live GitHub PR/tree lookup confirmed the 131-page inventory. All pages received a second concision decision in the JSON ledger: **39 edited, 92 retained** in this pass.

The edited pages drop from **27,194 to 25,951 prose words: 1,243 removed (4.6%)**. Across all 131 pages, that is **76,672 to 75,429 (1.6%)**. The FAQ drops from **3,021 to 2,593 (14.2%)**. This does not claim a tenfold reduction; removing that much would discard examples, caveats, or independently usable reference answers.

Counts include collapsed content, link labels, inline identifiers, and component titles/captions. They exclude frontmatter, code/Mermaid fences, imports, tags, and URLs. The JSON records the tokenization method and each page's before/after count. No content was hidden to manufacture a reduction.

### Where repetition was removed

| Area | Consolidation | Signal retained |
| --- | --- | --- |
| FAQ | Tighten 22 answers; remove the opening warning duplicated in its exact question. | Every question, eligibility condition, fee bound, recovery distinction, and destination link. |
| Integration and fit | Merge repeated Safe-module, routing, signer, and evidence framing. | Owner/module boundary, actual broadcaster, 10 gwei total-tip minimum, base-fee cap, recovery authority and delay. |
| Architecture and reference | Merge role/purpose paragraphs into the lead. | Execution ownership, coverage, speculative window, compatibility, and legacy heading fragments. |
| Onboarding and operations | Remove repeated confirmation and preparation wording. | Commands, prerequisites, UI labels, project/platform context, manager authorization, full-release and activation semantics. |
| Testing | Consolidate repeated mock, fuzz-filter, and broadcaster guidance. | Examples, outputs, run count, test interpretation, violations, and simulation limits. |
| Book | Tighten index framing and navigation. | All worked cases, code, figures, evidence limits, and historical qualifications. |

### Verification and remaining limits

- 30 repository tests, media-alt checks on 133 MDX files, internal link checks, and official strict Mintlify content prebuild pass.
- Fenced code and Mermaid remain byte-identical. Unique per-page link destinations and legacy fragment IDs are preserved. No navigation, dependency, snippet, or media changes.
- Independent semantic review checked the larger edits; final review restored qualifiers where shorter wording weakened the original meaning.
- Normal `pnpm test` remains blocked at Mintlify's connectivity/update bootstrap. A fresh client download also failed, so **current browser rendering is unverified**. Earlier rendering results above apply to earlier revisions. Hosted preview, icons, and full accessibility acceptance remain open.

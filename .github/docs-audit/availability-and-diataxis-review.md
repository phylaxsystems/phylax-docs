# Availability and Diataxis review

Scope: every content page changed by PR #213, its navigation, and the adjacent entry points needed to read the additions coherently. This supplements the [customer question map](./customer-onboarding-questions.md) and the earlier ZIP review. It is not a new audit of every case study or API page in the site.

Reviewed the complete 13-page supplied December 2026 denial-of-service explainer. The document establishes customer questions and a proposed threat model; implementation claims were compared with the owning contracts source. Private customer material is not copied into the published docs.

## Version evidence and unresolved deployment check

- Registry/guard consolidation: [contracts PR #61](https://github.com/phylaxsystems/credible-layer-contracts/pull/61), source revision `8f56c1cdb370e477640cf580d170c486d8bf4b8d`. This is the existing PR's guard and harness pin; it does not contain the new State Oracle timelock stack.
- Proposed State Oracle controls: [PR #60](https://github.com/phylaxsystems/credible-layer-contracts/pull/60), cumulative revision `c85a55b8e2a4ffd49ccedafdbea0699572281dbd`, includes the stacked administration, roles, verifier, whitelist/limit, and recovery changes in PRs #55–#59. GitHub returned OPEN and this head revision on 3 December 2026.
- Reviewed `StateOracle.sol`, `StateOracleAdministration.sol`, `StateOracleTimelock.sol`, `StateOracleUpgradeTimelock.sol`, and the migration README. Cross-checked the existing guard sources for threshold, error, and Safe-removal behavior. The proposed 75/25 block values are Ethereum Production/Alerting settings, not Ethereum/Linea settings.
- **Live implementation verification remains unresolved.** Attempted Etherscan/Lineascan reads at the addresses already in the docs. Web retrieval was unavailable; `evm-rca source --explorer` for the Ethereum proxy returned “Etherscan query rejected; no evidence verified.” Alternate Sourcify reads for the Ethereum and Linea proxies returned HTTP 502. No current implementation, ProxyAdmin owner, or controller configuration was inferred from repository source or a historical fork test.
- Public docs retain the existing deployment address list and label the new controls as proposed. Before relying on the proposal for a live deployment, verify the implementation, initialized per-oracle controller, ProxyAdmin ownership, delays, and migration execution onchain. An unchanged proxy address is insufficient. The first migration's notice cannot be enforced by the controller it is installing.

## Supplied explainer coverage

| Source section | Canonical documentation | Qualification or correction |
| --- | --- | --- |
| Summary and how denial works, pp. 2–3 | [Availability explanation](../../credible/availability-and-denial-of-service.mdx#why-a-protected-operation-can-become-unavailable) | Global markers can remain fresh while one protocol is censored. Eligibility is not inclusion; operator response is not a bounded SLA. |
| Architecture and controls, pp. 4–5 | [Version and timing reference](../../credible/credible-layer-contracts.mdx#next-state-oracle-version) | Existing Registry delay, assertion block delay, proposed administration delay, and proposed upgrade delay are separate. |
| Misused Phylax roles, pp. 6–8 | [Proposed notice period](../../credible/availability-and-denial-of-service.mdx#what-the-proposed-notice-period-protects) | Initial migration, malicious replacement code, verifier-internal authority, and non-cancellable queues limit the guarantee. |
| Misbehaving builders, p. 9 | [Recovery scenarios](../../credible/availability-and-denial-of-service.mdx#who-can-restore-access) | Removal is delayed; reporting, cooperation, alternate routes, and inclusion are dependencies. Builder overrides are not promised UI capabilities. |
| Stolen manager and combined cases, pp. 10–11 | [Recovery scenarios](../../credible/availability-and-denial-of-service.mdx#who-can-restore-access), [manager procedure](../../credible/recover-protocol-manager.mdx#if-the-current-manager-cannot-sign) | Revocation retains assertions. New-version re-registration waits the recorded deadline and still requires authorization. Normal transfers are distinct. Combined misuse can have no finite outage bound. |
| Integration types, p. 12 | [Integration-specific exits](../../credible/availability-and-denial-of-service.mdx#your-integration-determines-the-exit), [contract reference](../../credible/credible-layer-contracts.mdx#credible-safe-guard) | Generic/proxy threshold is 10 by default; Safe threshold is a constructor choice. Safe removal is gated. Registry-read failures differ. Modules are unsupported, not an exit recommendation. |
| What the customer controls, p. 13 | [Integration response plan](../../credible/dapp-integration.mdx#test-availability-and-recovery), [recovery rehearsal](../../credible/testing-strategy.mdx#5-rehearse-recovery), [monitoring signals](../../credible/credible-layer-contracts.mdx#monitoring-signals) | Budget detection, signers, customer timelocks, assertion deactivation, and inclusion. Separate existing events from proposed events and platform notifications. |
| Protection after an exit, p. 3 | [Reduced protection](../../credible/availability-and-denial-of-service.mdx#restoring-access-can-reduce-protection) | Fail-open or guard removal permits unchecked execution through other builders; participating builders may still enforce assertions. No automatic restoration or reversal of finalized transactions. |

## Diataxis placement review

No standalone Diataxis skill was available in the session/local catalog or `centaur-skills` search. Applied the repository's `AGENTS.md` Diataxis workflow and PR review instructions: identify the question, classify the page, keep sections in that mode, then link to other modes. `pages.csv` remains the page inventory.

| Changed page | Primary form and reader need | Review result |
| --- | --- | --- |
| `architecture-overview` | Explanation: how components enforce a policy | Keep the supported Safe boundary beside coverage and routing. |
| `assertions-overview` | Explanation: what assertions express | Link business-rule reasoning to policy design and implementations to the catalog. |
| `assign-protocol-manager` | How-to: configure a signing wallet | Retain setup sequence; link exceptional transfer/recovery conditions out. |
| `availability-and-denial-of-service` | Explanation: why denial happens and what recovery assumes | Keep scenario reasoning, authority dependencies, timing limits, and protection tradeoffs together. Procedures and method/event details link out. |
| `credible-introduction` | Explanation/entry point: understand the product and choose a path | Add an explicit overview → risks → integration path, with version reference. |
| `credible-layer-contracts` | Reference: exact machinery, methods, timing, and version scope | Separate proposed controllers from deployment addresses and guard source pin. Monitoring table describes onchain facts, not an alert-setup procedure. |
| `credible-layer-overview` | Explanation: how Ethereum enforcement works | Remove exclusive-authority and universally independent-recovery claims that conflicted with the threat model. |
| `credible-std-overview` | Reference: library scope and interfaces | Link guards to their owning contracts repository, separate from assertion SDK. |
| `dapp-integration` | How-to: prepare coverage, routes, authorities, and rollout | Keep a concrete response-planning sequence; link conceptual threats and exact events out. |
| `dapp-overview` | Navigation hub: choose a release-management task | Add maintenance/recovery routes without duplicating procedures. |
| `deploy-assertions-dapp` | How-to: review and authorize a prepared release | Keep scope checks before signing and receipt-first troubleshooting after deployment. Preserve the reviewer entry at Step 4. |
| `faq` | Explanation: answer common adoption and enforcement questions | Keep concise answers with canonical references; avoid a second recovery procedure or capability promise. |
| `managing-policy-deployments` | Explanation: distinguish policy, project, and upgrade authority | Keep authority reasoning here; setup and recovery stay in their how-to guides. |
| `policy-design` | Explanation: reason about coverage, thresholds, and exceptions | Keep worked financial examples and remaining-allowance reasoning; implementation/testing steps link out. |
| `recover-protocol-manager` | How-to: transfer or recover authority | Branch by signing availability and deployed cooldown; separate assertion removal and platform reconciliation; end with verification. |
| `should-you-use-phylax` | Explanation: evaluate fit and responsibilities | Qualify the authority answer and link the risk explanation at the decision point. |
| `testing-credible-block-guard` | How-to: run the existing local harness | Keep executable pinned commands, expected checks, and fixture limits. |
| `testing-strategy` | How-to: prepare evidence before production | Keep the isolated pilot and concrete recovery cases; do not turn source review or local time advances into live evidence. |
| `trust-model` | Explanation: understand assumptions and authority boundaries | Add State Oracle role/upgrade boundaries; link detailed scenarios without reproducing them. |
| `upgrade-protected-contracts` | How-to: complete maintenance and restore protection | Retain prerequisites, authorize → wait → execute → verify → restore sequence, including abandonment/rollback. |
| `use-the-platform` | How-to: operate prepared releases | Make the no-CLI review path visible without duplicating authoring instructions. |
| `work-with-phylax` | Explanation/landing page: understand the working process | Qualify recovery dependencies and authority while preserving the agreed delivery process. |

The new risk page sits in Explanation → Architecture and Principles, adjacent to the trust model. The two existing tutorials remain optional, managed learning paths; incident branches and exhaustive reference facts are not added to them. No route or compatibility anchor is removed.

## Reader journeys checked

1. **New evaluator:** introduction → enforcement overview → availability risks → integration plan. The reader encounters current/proposed distinctions before relying on a delay, then gets concrete planning and testing actions.
2. **Customer signer:** platform guide → manager setup → release review at Step 4 → authorization → effective activation and integration verification. No CLI installation is required to review a prepared release; signing, receipt, activation, and live enforcement remain distinct.
3. **Integration engineer:** coverage matrix → canonical guard reference/source → local harness → real submission path and recovery tests. Safe modules, proxy selectors, hooks, bypasses, and routing gaps remain visible.
4. **Maintenance owner:** upgrade guide → reviewed policy adjustment → effective removal → protocol upgrade → restoration and verification. Rollback and removed-release behavior are explicit.
5. **Incident responder:** FAQ/risk scenarios → recorded authorities and signals → manager recovery or protocol exit → verify policy state, platform state, and reduced protection. Version-specific cooldowns do not replace separate assertion removal.

Read-through checks cover purpose, terminology, sequencing, source/version consistency, duplicate procedures, circular recovery, link destinations, and discoverability.

## Validation

- Documentation tests: 27 passed. Accessibility and broken-link checks passed; the existing color-contrast warning remains.
- Checked 287 unique internal routes and fragments in changed content and audit pages using Mintlify's heading-ID rules; all resolve.
- Mintlify strict prebuild passed using the installed client. The normal `pnpm validate` wrapper failed twice in its network-check dependency (`p-cancelable`: “The onCancel handler was attached after the promise settled”), so the full `pnpm test` command did not complete successfully in this sandbox.
- Refreshed the inventory and checked whitespace. Browser rendering remains unavailable because the Chromium installer does not support this ARM64 sandbox.

Browser rendering and live deployment verification remain separate unverified checks; neither is implied by this review.

// Plain JavaScript in .jsx so Mintlify can import it as a snippet.
// These are teaching models, not the Assertion Enforcer or an EVM simulation.
export const ownershipCases = {
  unchanged: { label: 'Keep the current owner', after: 'Owner A', reason: 'The owner stays Owner A, so the equality check passes.' },
  changed: { label: 'Transfer to another owner', after: 'Owner B', reason: 'The owner changes from Owner A to Owner B, so the equality check rejects it.' },
  governance: { label: 'Approved governance transfer', after: 'Governance', reason: 'The owner changes. This rule has no approval input, so it rejects even an approved governance transfer.' },
};

export const evaluateOwnership = (scenario) => {
  const selected = ownershipCases[scenario];
  if (!selected) throw new Error('Choose a listed ownership scenario.');
  return { ...selected, allowed: selected.after === 'Owner A' };
};

export const evaluateOutflow = (used, proposed, limit) => {
  const values = [used, proposed, limit];
  if (values.some(value => !/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value)) || Number(value) > 1000000)) {
    return { error: 'Enter whole token amounts from 0 to 1,000,000 in all three fields.' };
  }
  const [prior, amount, cap] = values.map(Number);
  return { total: prior + amount, allowed: prior + amount <= cap, remaining: Math.max(0, cap - prior - amount) };
};

export const learningPaths = {
  learn: { label: 'Understand a policy', summary: 'Explore a decision, then reproduce it with local tests.', steps: [['Explore policy decisions', './policy-playground'], ['Run the local example', './pcl-quickstart'], ['Test allowed and rejected cases', './test-policy-behavior']] },
  integrate: { label: 'Integrate my protocol', summary: 'Define coverage, integration work, and the evidence needed for activation.', steps: [['Check the fit', './should-you-use-phylax'], ['Prepare integration requirements', './evaluate-credible-layer'], ['Plan the integration', './dapp-integration']] },
  operate: { label: 'Operate protection', summary: 'Verify the deployed configuration and follow the investigation or recovery workflow.', steps: [['Verify protection', './verify-protection'], ['Investigate a rejected transaction', './investigate-rejected-transaction'], ['Review recovery options', './recover-protocol-manager']] },
  agent: { label: 'Work with an AI agent', summary: 'Give your agent current documentation and a bounded task.', steps: [['Use these docs with an agent', './docs-for-agents'], ['Install the policy workflows', './agentic-pcl'], ['Create an assertion project', './agentic-pcl-create-project']] },
};

export const agentTasks = {
  understand: { label: 'Explain the protection model', request: 'Explain how assertions, participating builders, and onchain guards work together. List coverage assumptions and link each claim to its source. Make no changes.', pages: ['credible-layer-overview', 'trust-model', 'policy-inputs-and-coverage'] },
  test: { label: 'Implement and test locally', request: 'Inspect the protocol repository and the approved policy specification I provide. Identify missing inputs before editing. Implement the agreed rule, test allowed, rejected, and legitimate exception cases, and report commands, versions, results, and remaining gaps. Work locally; do not create platform resources or deploy.', pages: ['writing-your-own-policies', 'testing-assertions', 'agentic-pcl-create-project'] },
  review: { label: 'Prepare an integration review', request: 'Use the deployment records and policy requirements I provide to prepare an integration review. Identify target contracts, covered operations, guards, routing, signer authority, testing, and recovery gaps. Cite evidence for each finding. Do not sign, deploy, create platform resources, or change configuration.', pages: ['evaluate-credible-layer', 'dapp-integration', 'testing-strategy'] },
};

export const buildAgentPrompt = (task) => {
  const selected = agentTasks[task];
  if (!selected) throw new Error('Choose a listed agent task.');
  return `Use the current Phylax documentation at https://docs.phylax.systems/llms.txt.\nRead these pages before starting:\n${selected.pages.map(page => `- https://docs.phylax.systems/credible/${page}.md`).join('\n')}\n\n${selected.request}\n\nAsk for missing requirements or repository access. Do not invent addresses, CLI flags, supported networks, or test results. Inspect the installed pcl version and relevant command help before using it. Distinguish local test results, deployment confirmation, activation, Alerting observation, and Production enforcement. Never request private keys in chat.`;
};

import { ownershipCases, evaluateOwnership, evaluateOutflow } from '/snippets/interactive/models.jsx';

export const PolicyPlayground = () => {
  const [scenario, setScenario] = useState('unchanged');
  const [used, setUsed] = useState('400');
  const [proposed, setProposed] = useState('100');
  const [limit, setLimit] = useState('500');
  const owner = evaluateOwnership(scenario);
  const flow = evaluateOutflow(used, proposed, limit);
  const fieldClass = 'block w-full mt-2 rounded-lg border p-3 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100';
  return (
    <section aria-label="Interactive policy models" className="not-prose space-y-6 my-6">
      <div className="rounded-xl border border-gray-300 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold">1. Ownership rule</h2>
        <p className="my-3">Rule: owner after the operation must equal owner before it.</p>
        <label htmlFor="ownership-scenario" className="font-medium">Candidate operation</label>
        <select id="ownership-scenario" className={fieldClass} value={scenario} onChange={event => setScenario(event.target.value)}>
          {Object.entries(ownershipCases).map(([key, value]) => <option key={key} value={key}>{value.label}</option>)}
        </select>
        <div role="status" aria-atomic="true" className="mt-4 rounded-lg bg-gray-100 dark:bg-gray-800 p-4">
          <p className="font-semibold">{owner.allowed ? 'Passes the example rule' : 'Rejected by the example rule'}</p>
          <p className="mt-2">Owner A → {owner.after}</p>
          <p className="mt-2">{owner.reason}</p>
        </div>
      </div>
      <div className="rounded-xl border border-gray-300 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold">2. Outflow budget</h2>
        <p className="my-3">Rule: outflow already counted + candidate outflow ≤ window limit.</p>
        <p className="text-sm mb-4">Whole tokens in one fixed window snapshot. This model does not roll time forward or simulate transactions.</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {[['window-used', 'Outflow already counted', used, setUsed], ['candidate-outflow', 'Candidate outflow', proposed, setProposed], ['window-limit', 'Window limit', limit, setLimit]].map(([id, label, value, setter]) => (
            <label key={id} htmlFor={id} className="font-medium">{label}
              <input id={id} type="number" min="0" max="1000000" step="1" inputMode="numeric" value={value} onChange={event => setter(event.target.value)} className={fieldClass} aria-invalid={Boolean(flow.error)} aria-describedby="outflow-result" />
            </label>
          ))}
        </div>
        <div id="outflow-result" role="status" aria-atomic="true" className="mt-4 rounded-lg bg-gray-100 dark:bg-gray-800 p-4">
          {flow.error ? <p>{flow.error}</p> : <>
            <p className="font-semibold">{flow.allowed ? 'Within the example budget' : 'Exceeds the example budget'}</p>
            <p className="mt-2">{used} + {proposed} = {flow.total} tokens; limit {limit}.</p>
            <p className="mt-2">{flow.allowed ? `${flow.remaining} tokens would remain in this snapshot.` : 'The candidate would exceed the limit and is rejected by this rule.'}</p>
          </>}
        </div>
        <button type="button" className="mt-4 rounded-lg border px-4 py-2 font-medium" onClick={() => { setUsed('400'); setProposed('100'); setLimit('500'); }}>Reset outflow example</button>
      </div>
      <p className="text-sm">These are browser calculations, not PCL test results or evidence of live protection. The rules, examples, and limits are also documented below.</p>
    </section>
  );
};

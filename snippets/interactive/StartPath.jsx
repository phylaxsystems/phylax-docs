import { learningPaths } from '/snippets/interactive/models.jsx';

export const StartPath = () => {
  const [goal, setGoal] = useState('learn');
  const path = learningPaths[goal];
  return (
    <section aria-label="Find your documentation path" className="not-prose rounded-xl border border-gray-300 dark:border-gray-700 p-6 my-6">
      <label htmlFor="docs-goal" className="block font-semibold mb-2">What would you like to do?</label>
      <select id="docs-goal" value={goal} onChange={event => setGoal(event.target.value)} className="w-full rounded-lg border p-3 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        {Object.entries(learningPaths).map(([key, value]) => <option key={key} value={key}>{value.label}</option>)}
      </select>
      <div aria-live="polite" aria-atomic="true" className="mt-4">
        <p>{path.summary}</p>
        <ol className="list-decimal pl-6 mt-3 space-y-3">
          {path.steps.map(([title, href]) => <li key={href}><a className="underline" href={href}>{title}</a></li>)}
        </ol>
      </div>
    </section>
  );
};

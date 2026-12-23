import { agentTasks, buildAgentPrompt } from '/snippets/interactive/models.jsx';

export const AgentTaskBuilder = () => {
  const [task, setTask] = useState('understand');
  const [status, setStatus] = useState('');
  const prompt = buildAgentPrompt(task);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus('Prompt copied. Paste it into your agent.');
    } catch {
      setStatus('Copy is unavailable. Select and copy the prompt from the text field.');
    }
  };
  return (
    <section aria-label="Build an agent task" className="not-prose rounded-xl border border-gray-300 dark:border-gray-700 p-6 my-6">
      <label htmlFor="agent-task" className="block font-semibold mb-2">Choose a task</label>
      <select id="agent-task" value={task} onChange={event => { setTask(event.target.value); setStatus(''); }} className="w-full rounded-lg border p-3 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100">
        {Object.entries(agentTasks).map(([key, value]) => <option key={key} value={key}>{value.label}</option>)}
      </select>
      <label htmlFor="agent-prompt" className="block font-semibold mt-4 mb-2">Prompt to give your agent</label>
      <textarea id="agent-prompt" readOnly value={prompt} rows={14} className="w-full rounded-lg border p-3 font-mono text-sm bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100" />
      <button type="button" onClick={copy} className="mt-3 rounded-lg border px-4 py-2 font-medium">Copy task prompt</button>
      <p role="status" className="mt-2 text-sm">{status}</p>
      <p className="mt-3 text-sm">Choosing a task only prepares text. It does not contact an agent or run commands.</p>
    </section>
  );
};

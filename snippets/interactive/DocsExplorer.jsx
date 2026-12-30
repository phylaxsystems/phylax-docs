export const DocsExplorer = ({ pages, filterPages, buildSourcePack }) => {
  const [query, setQuery] = useState('');
  const [section, setSection] = useState('');
  const [type, setType] = useState('');
  const [selected, setSelected] = useState([]);
  const [status, setStatus] = useState('');
  const [origin, setOrigin] = useState('https://docs.phylax.systems');
  useEffect(() => { setOrigin(window.location.origin); }, []);
  const matches = filterPages(pages, query, section, type);
  const sections = [...new Set(pages.map(page => page.section.split(' / ')[0]))];
  const prompt = buildSourcePack(pages, selected, origin);
  const href = route => `../${route}`;
  const toggle = route => {
    setSelected(current => current.includes(route) ? current.filter(value => value !== route) : current.length < 6 ? [...current, route] : current);
    setStatus('');
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(prompt); setStatus('Source pack copied.'); }
    catch { setStatus('Copy is unavailable. Select and copy the source pack from the text field.'); }
  };
  const inputStyle = 'w-full rounded-lg border p-3 bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100';
  return (
    <section aria-label="Explore all documentation" className="not-prose rounded-xl border border-gray-300 dark:border-gray-700 p-5 my-6">
      <label htmlFor="docs-search" className="block font-semibold mb-2">Find a guide or reference</label>
      <input id="docs-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try ownership, Safe, snapshots, or recovery" className={inputStyle} />
      <div className="grid sm:grid-cols-2 gap-3 mt-4">
        <div><label htmlFor="docs-section" className="block mb-2">Collection</label><select id="docs-section" value={section} onChange={event => setSection(event.target.value)} className={inputStyle}><option value="">All collections</option>{sections.map(value => <option key={value}>{value}</option>)}</select></div>
        <div><label htmlFor="docs-type" className="block mb-2">Kind of help</label><select id="docs-type" value={type} onChange={event => setType(event.target.value)} className={inputStyle}><option value="">All kinds</option>{['Tutorial', 'How-to', 'Reference', 'Explanation'].map(value => <option key={value}>{value}</option>)}</select></div>
      </div>
      <div className="flex flex-wrap justify-between items-center gap-2 my-4">
        <p role="status">{matches.length} of {pages.length} pages</p>
        <button type="button" className="underline" onClick={() => { setQuery(''); setSection(''); setType(''); }}>Clear filters</button>
      </div>
      <p className="text-sm mb-3">Select up to six sources to prepare a focused agent task. Read each page’s evidence and limitations before adapting an example.</p>
      <ul aria-label="Matching documentation" className="max-h-96 overflow-y-auto divide-y divide-gray-200 dark:divide-gray-700 border rounded-lg">
        {matches.map(page => <li key={page.route} className="p-4">
          <a href={href(page.route)} className="font-semibold underline">{page.title}</a>
          <p className="text-sm mt-1">{page.description}</p>
          <p className="text-xs mt-2">{page.type} · {page.section}</p>
          <div className="flex flex-wrap items-center gap-4 mt-3 text-sm">
            <label className="flex gap-2 items-center"><input type="checkbox" checked={selected.includes(page.route)} disabled={!selected.includes(page.route) && selected.length >= 6} onChange={() => toggle(page.route)} /><span>Select {page.title}</span></label>
            <a href={href(page.route) + '.md'} className="underline">Markdown<span className="sr-only"> for {page.title}</span></a>
          </div>
        </li>)}
      </ul>
      {!matches.length && <p className="my-4">No pages match these filters. Try fewer words or clear the filters.</p>}
      <div className="mt-5 border-t pt-4">
        <h2 className="font-semibold">Your source pack ({selected.length}/6)</h2>
        <p className="text-sm mt-2">Selections stay in this tab while you filter. Reloading clears them. No documents are sent to an agent.</p>
        {selected.length >= 6 && <p role="status" className="text-sm mt-2">Six sources selected. Remove a source before adding another.</p>}
        {!!selected.length && <>
          <ul className="mt-3 space-y-2">{selected.map(route => <li key={route} className="flex justify-between gap-3"><span>{pages.find(page => page.route === route).title}</span><button type="button" className="underline shrink-0" aria-label={`Remove ${pages.find(page => page.route === route).title}`} onClick={() => toggle(route)}>Remove</button></li>)}</ul>
          <label htmlFor="docs-source-pack" className="block font-semibold mt-4 mb-2">Source pack to give your agent</label>
          <textarea id="docs-source-pack" readOnly value={prompt} rows={12} className={`${inputStyle} font-mono text-sm`} />
          <div className="flex flex-wrap gap-4 mt-3"><button type="button" onClick={copy} className="rounded-lg border px-4 py-2">Copy source pack</button><button type="button" className="underline" onClick={() => { setSelected([]); setStatus('Sources cleared.'); }}>Clear sources</button></div>
        </>}
        <p role="status" className="text-sm mt-2">{status}</p>
      </div>
    </section>
  );
};

export const filterPages = (pages, query, section = '', type = '') => {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return pages.filter(page => (!section || page.section.startsWith(`${section} /`) || page.section === section)
    && (!type || page.type === type)
    && terms.every(term => `${page.title} ${page.description} ${page.section} ${page.type}`.toLowerCase().includes(term)));
};

export const buildSourcePack = (pages, selected, origin = 'https://docs.phylax.systems') => {
  const sources = [...new Set(selected)].slice(0, 6).map(route => pages.find(page => page.route === route)).filter(Boolean);
  if (!sources.length) return '';
  return `Task: <describe one bounded outcome>\n\nRead these documentation sources:\n${sources.map(page => `- ${page.title}: ${origin}/${page.route}.md`).join('\n')}\n\nCite the pages you use. Ask for missing inputs and report unavailable sources.\nDistinguish local tests, deployment confirmation, activation, Alerting, and Production enforcement.\nRead each example's limitations; do not infer deployment readiness from compilation or a browser model.\nReport exact commands and observed results if tests are requested.\nDo not sign, deploy, or change live configuration.`;
};

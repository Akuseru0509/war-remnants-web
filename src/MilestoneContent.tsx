const documents = import.meta.glob<string>('./assets/documents/*.md', { eager: true, query: '?raw', import: 'default' })

function plainText(text: string) {
  return text
    .replace(/\[([^\]]+)\]\(https?:\/\/\S+\)/g, '$1')
    .replace(/\[\d+\]/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\n(?=-\s)/g, '\n\n')
    .split(/\n\s*\n/)
    .map(paragraph => paragraph.replace(/^-\s+/, '').replace(/\s*\n\s*/g, ' ').replace(/ {2,}/g, ' ').trim())
    .filter(Boolean)
    .join('\n\n')
}

export function getMilestoneDocument(year: string) {
  const source = Object.entries(documents).find(([path]) => new RegExp(`(?:/|_)${year}\\.md$`).test(path))?.[1] ?? ''
  const sections = [...source.replace(/\r\n/g, '\n').matchAll(/^## (.+)\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)]
    .map(match => ({ title: match[1].trim(), body: match[2].trim().replace(/\n-{3,}\s*$/, '') }))
  return {
    summary: plainText(sections.find(section => section.title === 'Mô tả ngắn')?.body ?? ''),
    sections: sections.filter(section => ['Bối cảnh', 'Diễn biến chính', 'Ý nghĩa'].includes(section.title))
      .map(section => ({ ...section, body: plainText(section.body) })),
  }
}

export function MilestoneContent({ year }: { year: string }) {
  const document = getMilestoneDocument(year)
  return <article className="milestone-content">
    {document.summary && <p className="milestone-summary">{document.summary}</p>}
    {document.sections.map(section => <section className="detail-section" key={section.title}>
      <h3>{section.title}</h3>
      {section.body.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    </section>)}
  </article>
}

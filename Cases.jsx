import { ExternalLink, FileText } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { cases } from '../data/content'

export default function Cases() {
  return (
    <section id="cases" className="section">
      <SectionTitle eyebrow="Real-World Cases" title="What Public Reports Tell Us" subtitle="Every item below comes from a trusted public source. Open the link to read the original." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cases.map((c) => (
          <div key={c.title} className="glass glass-hover flex flex-col p-6">
            <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-purple-500/20 px-3 py-1 text-xs font-bold text-purple-300">
              <FileText size={14} /> {c.tag}
            </span>
            <h3 className="text-lg font-bold text-white">{c.title}</h3>
            <p className="mt-3 flex-1 text-sm text-slate-300">{c.summary}</p>
            <p className="mt-4 text-xs text-slate-500">{c.source}, {c.year}</p>
            <a href={c.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:underline">
              Read the source <ExternalLink size={14} />
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

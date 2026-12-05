import { ExternalLink } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { references } from '../data/content'

export default function References() {
  return (
    <section id="references" className="section">
      <SectionTitle eyebrow="References" title="Research Sources" subtitle="All facts in this project come from the public sources below." />
      <ol className="glass divide-y divide-white/10">
        {references.map((r, i) => (
          <li key={r.link} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-white">{i + 1}. {r.title}</p>
              <p className="text-sm text-slate-400">{r.org}, {r.year}</p>
            </div>
            <a href={r.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:underline">
              Open link <ExternalLink size={14} />
            </a>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-center text-xs text-slate-500">Report pages are updated by their publishers. Figures quoted here refer to the edition named.</p>
    </section>
  )
}

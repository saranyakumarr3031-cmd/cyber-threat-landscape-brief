import SectionTitle from './SectionTitle'
import { protection } from '../data/content'

export default function Protection() {
  return (
    <section id="protection" className="section">
      <SectionTitle eyebrow="Protection Guide" title="Practical Steps for Students & Small Businesses" subtitle="Simple habits that block most everyday attacks. Start with one today." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {protection.map((p) => {
          const I = p.icon
          return (
            <div key={p.title} className="glass glass-hover group p-6">
              <span className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-blue-500/30 to-purple-500/30 p-3 transition group-hover:scale-110">
                <I className="text-cyan-300" size={26} />
              </span>
              <h3 className="font-bold text-white">{p.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {p.points.map((x) => <li key={x} className="flex gap-2"><span className="text-cyan-400">▹</span>{x}</li>)}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}

import { Target, GraduationCap, Rocket } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { about } from '../data/content'

const icons = [Target, GraduationCap, Rocket]

export default function About() {
  return (
    <section id="about" className="section">
      <SectionTitle eyebrow="About Project" title="Objective & Expected Outcome" />
      <div className="grid gap-6 md:grid-cols-3">
        {about.map((a, i) => {
          const I = icons[i]
          return (
            <div key={a.title} className="glass glass-hover p-6">
              <I className="mb-4 text-purple-400" size={30} />
              <h3 className="text-lg font-bold text-white">{a.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{a.text}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

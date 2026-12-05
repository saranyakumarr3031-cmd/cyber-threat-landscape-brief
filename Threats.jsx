import { useState } from 'react'
import { AlertTriangle, CheckCircle2, ExternalLink, Lightbulb, Users } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { threats } from '../data/content'

function Block({ title, children }) {
  return (
    <div>
      <h4 className="mb-2 text-sm font-bold uppercase tracking-wider text-cyan-300">{title}</h4>
      {children}
    </div>
  )
}

const List = ({ items, Icon, color }) => (
  <ul className="space-y-2">
    {items.map((i) => (
      <li key={i} className="flex gap-2 text-sm text-slate-300">
        <Icon size={16} className={`mt-0.5 shrink-0 ${color}`} /> <span>{i}</span>
      </li>
    ))}
  </ul>
)

export default function Threats() {
  const [active, setActive] = useState(0)
  const t = threats[active]
  const Icon = t.icon
  return (
    <section id="threats" className="section">
      <SectionTitle eyebrow="Cyber Threats" title="The Five Threats You Should Know" subtitle="Click a threat to learn what it is, how it works and how to defend against it." />
      <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-5">
        {threats.map((x, i) => {
          const I = x.icon
          return (
            <button key={x.id} onClick={() => setActive(i)}
              className={`glass glass-hover flex flex-col items-center gap-2 p-4 text-center text-sm font-semibold ${i === active ? 'border-cyan-400/70 bg-cyan-400/10 text-white' : 'text-slate-300'}`}>
              <I size={28} className={i === active ? 'text-cyan-300' : 'text-slate-400'} />
              {x.title}
            </button>
          )
        })}
      </div>
      <article key={t.id} className="glass animate-fade-up p-6 sm:p-10">
        <div className="mb-6 flex items-center gap-4">
          <span className="rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 p-3"><Icon size={32} className="text-white" /></span>
          <h3 className="text-2xl font-extrabold text-white sm:text-3xl">{t.title}</h3>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <Block title="What is it?"><p className="text-slate-300">{t.what}</p></Block>
          <Block title="How does it work?"><p className="text-slate-300">{t.how}</p></Block>
          <Block title="Real-world example">
            <div className="rounded-xl border border-purple-400/30 bg-purple-500/10 p-4">
              <p className="text-sm text-slate-200">{t.example.text}</p>
              <a href={t.example.link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-cyan-300 hover:underline">
                {t.example.source} ({t.example.year}) <ExternalLink size={14} />
              </a>
            </div>
          </Block>
          <Block title="Who is affected?"><p className="flex gap-2 text-slate-300"><Users size={18} className="mt-1 shrink-0 text-blue-400" />{t.who}</p></Block>
          <Block title="Possible consequences"><List items={t.consequences} Icon={AlertTriangle} color="text-amber-400" /></Block>
          <Block title="How to protect yourself"><List items={t.protect} Icon={CheckCircle2} color="text-emerald-400" /></Block>
        </div>
        <div className="mt-8 rounded-xl border border-cyan-400/30 bg-cyan-400/5 p-5">
          <Block title="Cybersecurity tips"><List items={t.tips} Icon={Lightbulb} color="text-cyan-300" /></Block>
        </div>
      </article>
    </section>
  )
}

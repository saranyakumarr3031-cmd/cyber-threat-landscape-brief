import { ArrowRight, Download, ShieldCheck } from 'lucide-react'
import { heroStats } from '../data/content'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
        <div className="animate-fade-up">
          <span className="glass inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" /> Cybersecurity Awareness Project
          </span>
          <h1 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            Cyber Threat <span className="grad-text">Landscape Brief</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">
            A beginner-friendly guide to the five cyber threats students and small businesses face most often, backed by real public
            reports and practical steps to stay safe.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#threats" className="btn-primary">Explore Threats <ArrowRight size={18} /></a>
            <a href="#poster" className="btn-ghost"><Download size={18} /> Awareness Poster</a>
          </div>
        </div>
        <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
          <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-cyan-400/30" />
          <div className="absolute inset-8 animate-spin-slow rounded-full border border-purple-400/30 [animation-direction:reverse]" />
          <div className="absolute inset-16 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 blur-2xl" />
          <div className="glass animate-float flex h-40 w-40 items-center justify-center rounded-3xl sm:h-52 sm:w-52">
            <ShieldCheck className="text-cyan-300 drop-shadow-[0_0_25px_rgba(34,211,238,.7)]" size={96} strokeWidth={1.5} />
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-4 px-4 pb-8 sm:grid-cols-3 sm:px-6">
        {heroStats.map((s) => (
          <div key={s.label} className="glass glass-hover p-6 text-center">
            <p className="grad-text text-4xl font-black">{s.value}</p>
            <p className="mt-2 text-sm text-slate-300">{s.label}</p>
            <p className="mt-1 text-xs text-slate-500">{s.source}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

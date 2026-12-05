import { useState } from 'react'
import { Download, FileDown, ShieldCheck } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { posterItems, posterMessage } from '../data/content'
import { downloadPosterPng, downloadPosterPdf } from '../utils/poster'

export default function Poster() {
  const [busy, setBusy] = useState(false)
  const run = async (fn) => {
    setBusy(true)
    try { await fn() } finally { setBusy(false) }
  }
  return (
    <section id="poster" className="section">
      <SectionTitle eyebrow="Awareness Poster" title="Think Before You Click" subtitle="Download the poster and share it in your classroom, lab or office." />
      <div className="mx-auto max-w-xl">
        <div className="relative overflow-hidden rounded-3xl border border-cyan-400/40 bg-gradient-to-b from-navy-900 via-navy-950 to-[#1a0b3b] p-8 shadow-2xl shadow-purple-500/20 sm:p-10">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-purple-500/25 blur-3xl" />
          <div className="relative text-center">
            <ShieldCheck size={64} className="mx-auto text-cyan-300 drop-shadow-[0_0_20px_rgba(34,211,238,.8)]" strokeWidth={1.5} />
            <h3 className="mt-4 text-4xl font-black leading-tight sm:text-5xl"><span className="grad-text">THINK BEFORE YOU CLICK!</span></h3>
            <ul className="mt-8 space-y-3 text-left">
              {posterItems.map((item, i) => (
                <li key={item} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 text-sm font-black text-navy-950">{i + 1}</span>
                  <span className="font-semibold text-slate-100">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 rounded-xl bg-gradient-to-r from-blue-500/30 via-cyan-500/30 to-purple-500/30 px-4 py-4 text-lg font-extrabold tracking-wide text-white">{posterMessage}</p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button disabled={busy} onClick={() => run(downloadPosterPng)} className="btn-primary disabled:opacity-60"><Download size={18} /> Download Poster (PNG)</button>
          <button disabled={busy} onClick={() => run(downloadPosterPdf)} className="btn-ghost disabled:opacity-60"><FileDown size={18} /> Download as PDF</button>
        </div>
      </div>
    </section>
  )
}

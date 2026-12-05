import { useState } from 'react'
import { Menu, ShieldCheck, X } from 'lucide-react'
import { navLinks } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="flex items-center gap-2 font-extrabold text-white">
          <span className="rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 p-1.5">
            <ShieldCheck size={20} className="text-navy-950" />
          </span>
          <span className="text-sm sm:text-base">CyberBrief</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-cyan-300">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button className="rounded-lg p-2 text-slate-200 hover:bg-white/10 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-white/10 bg-navy-950/95 px-4 py-3 lg:hidden">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-medium text-slate-200 hover:bg-white/10">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

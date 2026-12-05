import { ShieldCheck } from 'lucide-react'
import { navLinks } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center sm:px-6">
        <div className="flex items-center gap-2 font-extrabold text-white"><ShieldCheck className="text-cyan-300" /> Cyber Threat Landscape Brief</div>
        <ul className="flex flex-wrap justify-center gap-4 text-sm text-slate-400">
          {navLinks.map((l) => <li key={l.id}><a className="hover:text-cyan-300" href={`#${l.id}`}>{l.label}</a></li>)}
        </ul>
        <p className="text-xs text-slate-500">Educational college project. Content summarises public reports; always check the original sources.</p>
        <p className="text-xs text-slate-600">© {new Date().getFullYear()} Cyber Threat Landscape Brief. Stay alert. Stay secure.</p>
      </div>
    </footer>
  )
}

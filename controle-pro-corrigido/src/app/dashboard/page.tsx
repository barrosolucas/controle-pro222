'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Dashboard() {
  return (
    <div className="min-h-screen px-6 py-10 md:px-12">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
          Hub
        </p>
        <h1 className="mt-2 text-4xl font-semibold text-white">Dashboard</h1>
        
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md">
          <p className="text-slate-400 mb-6">Em desenvolvimento. Volte em breve!</p>
          <Link
            href="/conciliacao"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium hover:brightness-110 transition-all"
          >
            Ir para Conciliação
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  )
}

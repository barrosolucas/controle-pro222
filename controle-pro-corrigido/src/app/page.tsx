'use client'

import Link from 'next/link'
import { TrendingUp, Wallet, BarChart3, Calendar } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen px-6 py-20 md:px-12">
      <div className="mx-auto max-w-5xl">
        {/* Hero */}
        <div className="text-center animate-fadeIn">
          <div className="inline-block rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 mb-6">
            <p className="text-sm font-medium text-cyan-300">
              🎯 Gestão de banca premium
            </p>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Controle<span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"> PRO</span>
          </h1>
          
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
            Gerencie sua banca de apostas esportivas com precisão. Rastreie operações, 
            calcule hedge, reconcilie casas e otimize seus resultados.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/dashboard"
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg shadow-cyan-500/20 hover:brightness-110 transition-all"
            >
              Acessar dashboard
            </Link>
            <Link
              href="/conciliacao"
              className="px-8 py-3 rounded-xl border border-white/10 bg-white/5 text-white font-medium hover:bg-white/10 transition-all"
            >
              Conciliação
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-24 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md hover:border-cyan-400/30 transition-colors animate-slideUp">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400/20 to-blue-500/20 flex items-center justify-center mb-4">
              <Wallet className="text-cyan-400" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Conciliação de Saldo</h3>
            <p className="text-slate-400">Gerencie todas as casas de apostas, adicione novas, edite saldos e reconcilie sua banca em tempo real.</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md hover:border-cyan-400/30 transition-colors animate-slideUp" style={{ animationDelay: '0.1s' }}>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-400/20 to-teal-500/20 flex items-center justify-center mb-4">
              <BarChart3 className="text-emerald-400" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Calculadora de Operações</h3>
            <p className="text-slate-400">Calcule hedge, duplo green, freebet extraction e super odds com precisão.</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md hover:border-cyan-400/30 transition-colors animate-slideUp" style={{ animationDelay: '0.2s' }}>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-400/20 to-orange-500/20 flex items-center justify-center mb-4">
              <TrendingUp className="text-amber-400" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Evolução de Banca</h3>
            <p className="text-slate-400">Visualize gráficos de ROI, lucro por mês e análise detalhada do desempenho.</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md hover:border-cyan-400/30 transition-colors animate-slideUp" style={{ animationDelay: '0.3s' }}>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-400/20 to-rose-500/20 flex items-center justify-center mb-4">
              <Calendar className="text-pink-400" size={24} />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Calendário & Ranking</h3>
            <p className="text-slate-400">Organize operações por data, veja os melhores dias e ranking de performance.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

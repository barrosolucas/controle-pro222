'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BarChart3, Wallet, Home } from 'lucide-react'

export default function Navigation() {
  const pathname = usePathname()
  
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')
  
  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/dashboard', label: 'Dashboard', icon: BarChart3 },
    { href: '/conciliacao', label: 'Conciliação', icon: Wallet },
  ]

  return (
    <nav className="sticky top-0 z-40 border-b border-white/10 bg-slate-900/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
              <span className="text-lg font-bold text-white">₹</span>
            </div>
            <span className="font-semibold text-white hidden sm:inline">Controle <span className="text-cyan-400">PRO</span></span>
          </Link>
          
          <div className="flex items-center gap-1">
            {navItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(href)
                    ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/40'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={18} />
                <span className="hidden md:inline">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

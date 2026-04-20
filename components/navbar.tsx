'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { ShoppingBag, LayoutDashboard, LogOut, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<string | null>(null)
  const [userName, setUserName] = useState<string>('')
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    const role = localStorage.getItem('userRole')
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    setIsLoggedIn(!!token)
    setUserRole(role)
    setUserName(user?.nama_user || user?.name || '')
  }, [pathname])

  const handleLogout = () => {
    localStorage.clear()
    router.push('/')
  }

  const dashboardPath = userRole === 'admin' ? '/dashboard/admin' : '/dashboard/user'

  return (
    <nav className="bg-white border-b border-gray-100 fixed w-full top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-blue-600 text-lg">
            <ShoppingBag className="w-5 h-5" />
            TokoCP5
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-2">
            <Link href="/" className={`px-3 py-2 rounded-lg text-sm font-medium transition ${pathname === '/' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}>
              Beranda
            </Link>
            {isLoggedIn ? (
              <>
                <Link href={dashboardPath} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition ${pathname.includes('/dashboard') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <div className="flex items-center gap-3 ml-2 pl-3 border-l border-gray-200">
                  <span className="text-sm text-gray-500">Halo, <span className="font-medium text-gray-700">{userName}</span></span>
                  <button onClick={handleLogout} className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition">
                    <LogOut className="w-4 h-4" />
                    Keluar
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link href="/login" className={`px-3 py-2 rounded-lg text-sm font-medium transition ${pathname === '/login' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}>
                  Masuk
                </Link>
                <Link href="/register" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition">
                  Daftar
                </Link>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-50" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden py-3 border-t border-gray-100 space-y-1">
            <Link href="/" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50">Beranda</Link>
            {isLoggedIn ? (
              <>
                <Link href={dashboardPath} onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50">Dashboard</Link>
                <button onClick={handleLogout} className="w-full text-left px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50">Keluar</button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50">Masuk</Link>
                <Link href="/register" onClick={() => setMenuOpen(false)} className="block px-3 py-2 rounded-lg text-sm text-blue-600 font-medium hover:bg-blue-50">Daftar</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const token = localStorage.getItem('token')
    const role = localStorage.getItem('userRole')
    
    setIsLoggedIn(!!token)
    setUserRole(role)
  }, [pathname])

  const handleLogout = () => {
    localStorage.clear()
    window.location.href = '/'
  }

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-blue-600">
            Toko Online CP5
          </Link>

          {/* Menu */}
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className={`px-3 py-2 rounded ${pathname === '/' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
            >
              Beranda
            </Link>
            
            {isLoggedIn ? (
              <>
                {userRole === 'admin' ? (
                  <Link
                    href="/dashboard/admin"
                    className={`px-3 py-2 rounded ${pathname.includes('/dashboard/admin') ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
                  >
                    Dashboard Admin
                  </Link>
                ) : (
                  <Link
                    href="/dashboard/user"
                    className={`px-3 py-2 rounded ${pathname.includes('/dashboard/user') ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
                  >
                    Dashboard User
                  </Link>
                )}
                
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`px-3 py-2 rounded ${pathname === '/login' ? 'bg-blue-100 text-blue-600' : 'text-gray-600 hover:text-blue-600'}`}
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
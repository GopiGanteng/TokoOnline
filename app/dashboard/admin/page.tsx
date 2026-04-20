'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { getBarang, getUsers, insertBarangWithFile, updateBarangWithFile, deleteBarang, registerUser } from '@/lib/api'
import { Package, Users, Plus, Edit2, Trash2, X, Check, Search, UserPlus, ChevronDown } from 'lucide-react'

type Tab = 'barang' | 'users' | 'formBarang' | 'formUser'

const emptyBarang = { id: '', nama_barang: '', harga: '', stok: '', deskripsi: '' }
const emptyUser = { name: '', email: '', password: '', role: 'user' }

function Toast({ msg, onClose }: { msg: { type: 'success' | 'error'; text: string } | null; onClose: () => void }) {
  if (!msg) return null
  return (
    <div className={`fixed top-20 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition-all ${msg.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
      {msg.type === 'success' ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
      {msg.text}
      <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100"><X className="w-3 h-3" /></button>
    </div>
  )
}

export default function AdminDashboard() {
  const [tab, setTab] = useState<Tab>('barang')
  const [barangList, setBarangList] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')
  const [barangForm, setBarangForm] = useState(emptyBarang)
  const [userForm, setUserForm] = useState(emptyUser)
  const [isEditBarang, setIsEditBarang] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('token')
    const role = localStorage.getItem('userRole')
    if (!token || role !== 'admin') { router.push('/login'); return }
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    const [b, u] = await Promise.all([getBarang(), getUsers()])
    if (b.status) setBarangList(b.data || [])
    if (u.status) setUsers(u.user || u.data || [])
    setLoading(false)
  }

  const showMsg = (type: 'success' | 'error', text: string) => {
    setMsg({ type, text })
    setTimeout(() => setMsg(null), 3500)
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }

  const handleBarangSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!imageFile && !isEditBarang) { showMsg('error', 'Gambar produk wajib diisi'); return }
    setSaving(true)
    try {
      const fd = new FormData()
      fd.append('nama_barang', barangForm.nama_barang)
      fd.append('harga', barangForm.harga)
      fd.append('stok', barangForm.stok)
      fd.append('deskripsi', barangForm.deskripsi)
      if (imageFile) fd.append('image', imageFile)

      const res = isEditBarang
        ? await updateBarangWithFile(barangForm.id, fd)
        : await insertBarangWithFile(fd)

      if (res.status) {
        showMsg('success', isEditBarang ? 'Barang berhasil diupdate' : 'Barang berhasil ditambahkan')
        setBarangForm(emptyBarang); setIsEditBarang(false); setImageFile(null); setImagePreview('')
        setTab('barang'); fetchData()
      } else {
        const m = res.message
        showMsg('error', typeof m === 'string' ? m : JSON.stringify(m))
      }
    } finally { setSaving(false) }
  }

  const handleUserSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await registerUser({
        name: userForm.name, email: userForm.email,
        password: userForm.password, role: userForm.role
      })
      if (res.status) {
        showMsg('success', 'User berhasil ditambahkan')
        setUserForm(emptyUser); setTab('users'); fetchData()
      } else {
        const m = res.message
        if (typeof m === 'object') {
          const first = Object.values(m)[0]
          showMsg('error', Array.isArray(first) ? first[0] : 'Gagal menambah user')
        } else showMsg('error', m || 'Gagal menambah user')
      }
    } finally { setSaving(false) }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus barang ini?')) return
    const res = await deleteBarang(id)
    if (res.status) { showMsg('success', 'Barang dihapus'); fetchData() }
    else showMsg('error', 'Gagal menghapus barang')
  }

  const handleEdit = (b: any) => {
    setBarangForm({ id: String(b.id), nama_barang: b.nama_barang, harga: String(b.harga), stok: String(b.stok), deskripsi: b.deskripsi || '' })
    setIsEditBarang(true); setImageFile(null)
    setImagePreview(b.image ? `https://learn.smktelkom-mlg.sch.id/toko/storage/${b.image}` : '')
    setTab('formBarang')
  }

  const adminName = JSON.parse(localStorage.getItem('user') || '{}')?.name || 'Admin'

  const filteredBarang = barangList.filter(b => b.nama_barang?.toLowerCase().includes(search.toLowerCase()))
  const filteredUsers = users.filter((u: any) => u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase()))

  const tabs: { key: Tab; label: string; icon: any }[] = [
    { key: 'barang', label: 'Barang', icon: Package },
    { key: 'users', label: 'Pengguna', icon: Users },
    { key: 'formBarang', label: isEditBarang ? 'Edit Barang' : 'Tambah Barang', icon: Plus },
    { key: 'formUser', label: 'Tambah User', icon: UserPlus },
  ]

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full" />
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Toast msg={msg} onClose={() => setMsg(null)} />

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Admin</h1>
          <p className="text-gray-500 text-sm mt-0.5">Selamat datang, {adminName}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-5 border border-blue-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center shadow-sm">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{barangList.length}</div>
              <div className="text-sm text-gray-500">Total Barang</div>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-5 border border-green-100">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-green-600 rounded-xl flex items-center justify-center shadow-sm">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{users.length}</div>
              <div className="text-sm text-gray-500">Total Pengguna</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl mb-6 flex-wrap">
        {tabs.map(t => (
          <button key={t.key} onClick={() => { setTab(t.key); setSearch('') }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition ${tab === t.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
            <t.icon className="w-4 h-4" />{t.label}
          </button>
        ))}
      </div>

      {/* Search bar for list tabs */}
      {(tab === 'barang' || tab === 'users') && (
        <div className="relative mb-5">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder={tab === 'barang' ? 'Cari barang...' : 'Cari pengguna...'}
          />
        </div>
      )}

      {/* Barang Tab */}
      {tab === 'barang' && (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Daftar Barang</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">{filteredBarang.length} item</span>
              <button onClick={() => { setBarangForm(emptyBarang); setIsEditBarang(false); setImageFile(null); setImagePreview(''); setTab('formBarang') }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition">
                <Plus className="w-3.5 h-3.5" /> Tambah
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>{['Gambar', 'Nama', 'Harga', 'Stok', 'Deskripsi', 'Aksi'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredBarang.map((b: any) => (
                  <tr key={b.id} className="hover:bg-gray-50 transition">
                    <td className="px-5 py-3">
                      {b.image ? (
                        <img src={`https://learn.smktelkom-mlg.sch.id/toko/storage/${b.image}`} alt={b.nama_barang} className="w-12 h-12 object-cover rounded-lg border border-gray-100" />
                      ) : (
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                          <Package className="w-5 h-5 text-gray-300" />
                        </div>
                      )}
                    </td>
                    <td className="px-5 py-3 font-medium text-gray-900">{b.nama_barang}</td>
                    <td className="px-5 py-3 text-gray-600">Rp {Number(b.harga).toLocaleString('id-ID')}</td>
                    <td className="px-5 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${Number(b.stok) > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {b.stok} unit
                      </span>
                    </td>
                    <td className="px-5 py-3 text-gray-500 max-w-xs truncate">{b.deskripsi || '-'}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleEdit(b)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(String(b.id))} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition" title="Hapus">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredBarang.length === 0 && <div className="text-center py-12 text-gray-400 text-sm">Tidak ada barang</div>}
          </div>
        </div>
      )}

      {/* Users Tab */}
      {tab === 'users' && (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Data Pengguna</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">{filteredUsers.length} pengguna</span>
              <button onClick={() => setTab('formUser')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700 transition">
                <UserPlus className="w-3.5 h-3.5" /> Tambah
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>{['#', 'Nama', 'Email', 'Role', 'Bergabung'].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredUsers.map((u: any, i: number) => (
                  <tr key={u.id} className="hover:bg-gray-50 transition">
                    <td className="px-5 py-3 text-gray-400 text-xs">{i + 1}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {u.name?.charAt(0)?.toUpperCase() || '?'}
                        </div>
                        <span className="font-medium text-gray-900">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-gray-500">{u.email}</td>
                    <td className="px-5 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        u.role?.toLowerCase() === 'admin' ? 'bg-purple-100 text-purple-700' :
                        u.role?.toLowerCase() === 'kasir' ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>{u.role}</span>
                    </td>
                    <td className="px-5 py-3 text-gray-400 text-xs">
                      {u.created_at ? new Date(u.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredUsers.length === 0 && <div className="text-center py-12 text-gray-400 text-sm">Tidak ada pengguna</div>}
          </div>
        </div>
      )}

      {/* Form Barang */}
      {tab === 'formBarang' && (
        <div className="max-w-xl bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-gray-900 text-lg">{isEditBarang ? 'Edit Barang' : 'Tambah Barang Baru'}</h2>
            {isEditBarang && (
              <button onClick={() => { setBarangForm(emptyBarang); setIsEditBarang(false); setImageFile(null); setImagePreview(''); setTab('barang') }}
                className="text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1">
                <X className="w-4 h-4" /> Batal
              </button>
            )}
          </div>

          <form onSubmit={handleBarangSubmit} className="space-y-4">
            {/* Image upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Gambar Produk {!isEditBarang && <span className="text-red-500">*</span>}</label>
              <div
                onClick={() => fileRef.current?.click()}
                className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition"
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="preview" className="w-32 h-32 object-cover rounded-lg mx-auto" />
                ) : (
                  <div className="py-4">
                    <Package className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Klik untuk upload gambar</p>
                    <p className="text-xs text-gray-300 mt-1">JPG, JPEG, PNG</p>
                  </div>
                )}
              </div>
              <input ref={fileRef} type="file" accept="image/jpg,image/jpeg,image/png" onChange={handleImageChange} className="hidden" />
              {imageFile && <p className="text-xs text-green-600 mt-1">✓ {imageFile.name}</p>}
            </div>

            {[
              { key: 'nama_barang', label: 'Nama Barang', type: 'text', placeholder: 'Nama produk', required: true },
              { key: 'harga', label: 'Harga (Rp)', type: 'number', placeholder: '0', required: true },
              { key: 'stok', label: 'Stok', type: 'number', placeholder: '0', required: true },
              { key: 'deskripsi', label: 'Deskripsi', type: 'text', placeholder: 'Deskripsi singkat', required: false },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
                <input
                  type={f.type} value={barangForm[f.key as keyof typeof barangForm]}
                  onChange={e => setBarangForm({ ...barangForm, [f.key]: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={f.placeholder} required={f.required}
                />
              </div>
            ))}

            <button type="submit" disabled={saving}
              className="w-full py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 disabled:opacity-60 transition flex items-center justify-center gap-2 mt-2">
              {saving ? <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Menyimpan...</> : (isEditBarang ? 'Simpan Perubahan' : 'Tambah Barang')}
            </button>
          </form>
        </div>
      )}

      {/* Form User */}
      {tab === 'formUser' && (
        <div className="max-w-md bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 text-lg mb-6">Tambah Pengguna Baru</h2>
          <form onSubmit={handleUserSubmit} className="space-y-4">
            {[
              { key: 'name', label: 'Nama Lengkap', type: 'text', placeholder: 'Nama pengguna' },
              { key: 'email', label: 'Email', type: 'email', placeholder: 'email@contoh.com' },
              { key: 'password', label: 'Password', type: 'password', placeholder: 'Minimal 6 karakter' },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
                <input
                  type={f.type} value={userForm[f.key as keyof typeof userForm]}
                  onChange={e => setUserForm({ ...userForm, [f.key]: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={f.placeholder} required minLength={f.key === 'password' ? 6 : undefined}
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Role</label>
              <div className="relative">
                <select
                  value={userForm.role}
                  onChange={e => setUserForm({ ...userForm, role: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                  <option value="kasir">Kasir</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="flex gap-3 pt-1">
              <button type="submit" disabled={saving}
                className="flex-1 py-2.5 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 disabled:opacity-60 transition flex items-center justify-center gap-2">
                {saving ? <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Menyimpan...</> : <><UserPlus className="w-4 h-4" />Tambah User</>}
              </button>
              <button type="button" onClick={() => { setUserForm(emptyUser); setTab('users') }}
                className="px-4 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm hover:bg-gray-50 transition">
                Batal
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

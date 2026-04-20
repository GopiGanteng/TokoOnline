export interface User {
  id: string
  name: string
  email: string
  phone?: string
  address?: string
  role: 'user' | 'admin'
  createdAt: string
}

export interface Barang {
  id: string
  nama: string
  harga: number
  stok: number
  deskripsi?: string
  gambar?: string
  createdAt: string
}

export interface Transaction {
  id: string
  userId: string
  items: {
    barang_id: string
    nama: string
    quantity: number
    harga: number
  }[]
  total: number
  status: 'pending' | 'completed' | 'cancelled'
  createdAt: string
}
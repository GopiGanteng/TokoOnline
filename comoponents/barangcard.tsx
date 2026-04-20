import { Barang } from '@/types'

interface BarangCardProps {
  barang: Barang
  onEdit?: (barang: Barang) => void
  onAddToCart?: () => void
  isAdmin: boolean
}

export default function BarangCard({ barang, onEdit, onAddToCart, isAdmin }: BarangCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      {barang.gambar && (
        <div className="h-48 overflow-hidden">
          <img
            src={barang.gambar}
            alt={barang.nama}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{barang.nama}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {barang.deskripsi || 'Tidak ada deskripsi'}
        </p>
        
        <div className="flex justify-between items-center mb-3">
          <span className="text-xl font-bold text-blue-600">
            Rp {barang.harga.toLocaleString()}
          </span>
          <span className={`px-2 py-1 rounded text-sm ${barang.stok > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            Stok: {barang.stok}
          </span>
        </div>
        
        <div className="flex gap-2">
          {isAdmin ? (
            <button
              onClick={() => onEdit?.(barang)}
              className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Edit
            </button>
          ) : (
            <button
              onClick={onAddToCart}
              disabled={barang.stok === 0}
              className={`flex-1 py-2 rounded ${barang.stok > 0 ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
            >
              {barang.stok > 0 ? 'Tambah ke Keranjang' : 'Stok Habis'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
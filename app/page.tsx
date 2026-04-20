import Link from 'next/link'
import { ShoppingBag, Truck, Shield, Star, ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-24 pb-16 text-center">
        <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-600 text-sm font-medium px-3 py-1 rounded-full mb-6">
          <Star className="w-3.5 h-3.5" /> Toko Online Terpercaya
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
          Belanja Online <span className="text-blue-600">Mudah & Cepat</span>
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto mb-8">
          Temukan produk terbaik dengan harga spesial. Pengiriman cepat ke seluruh Indonesia.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/register" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition">
            Mulai Belanja <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/login" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-700 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition">
            Sudah punya akun? Masuk
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-gray-100 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-3 gap-6 text-center">
          {[
            { value: '10K+', label: 'Produk Tersedia', color: 'text-blue-600' },
            { value: '24/7', label: 'Layanan Online', color: 'text-green-600' },
            { value: '100%', label: 'Kepuasan Pelanggan', color: 'text-purple-600' },
          ].map(s => (
            <div key={s.label}>
              <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-gray-500 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Mengapa Pilih TokoCP5?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: ShoppingBag, title: 'Produk Lengkap', desc: 'Ribuan produk dari berbagai kategori dengan kualitas terjamin.', color: 'bg-blue-50 text-blue-600' },
            { icon: Truck, title: 'Pengiriman Cepat', desc: 'Pengiriman ke seluruh Indonesia, 1–3 hari sampai di tangan Anda.', color: 'bg-green-50 text-green-600' },
            { icon: Shield, title: 'Transaksi Aman', desc: 'Sistem pembayaran terenkripsi dengan garansi uang kembali.', color: 'bg-purple-50 text-purple-600' },
          ].map(f => (
            <div key={f.title} className="p-6 rounded-2xl border border-gray-100 hover:shadow-md transition">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="bg-blue-600 rounded-2xl p-10 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Siap Mulai Belanja?</h2>
          <p className="text-blue-100 mb-6 text-sm">Daftar gratis dan dapatkan pengalaman belanja terbaik.</p>
          <Link href="/register" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl font-medium hover:bg-blue-50 transition">
            Daftar Gratis <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6 text-center text-sm text-gray-400">
        © 2024 TokoCP5. Semua hak dilindungi.
      </footer>
    </div>
  )
}

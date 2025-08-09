"use client"

import { Package } from "lucide-react"

const ProdukUnggulan = () => {
  const PlaceholderImage = ({ height, text, className, style }) => (
    <div
      className={`bg-gray-200 flex items-center justify-center text-gray-500 text-sm ${className}`}
      style={{ ...style, height: height || "200px" }}
    >
      {text || "Gambar akan ditambahkan"}
    </div>
  )

  const products = [
    {
      id: 1,
      name: "Emping Mlinjo",
      description:
        "Emping mlinjo renyah khas Gumawang, diolah secara tradisional tanpa bahan pengawet. Cocok untuk camilan atau pelengkap hidangan.",
      image: "/images/produk/mlinjo.jpg",
      placeholder: "Foto Emping Mlinjo",
    },
    {
      id: 2,
      name: "Keripik Talas",
      description: "Keripik talas gurih dan renyah, dibuat dari talas pilihan hasil panen petani lokal.",
      image: "/images/produk/talas.jpg",
      placeholder: "Foto Keripik Talas",
    },
    {
      id: 3,
      name: "Keripik Singkong",
      description: "Keripik singkong dengan rasa otentik, tanpa bahan kimia tambahan. Cocok untuk segala suasana.",
      image: "/images/produk/singkong.jpg",
      placeholder: "Foto Keripik Singkong",
    },
    {
      id: 4,
      name: "Keripik Pisang",
      description: "Keripik pisang manis dan renyah, diolah dari pisang pilihan khas Gumawang.",
      image: "/images/produk/pisang.jpeg",
      placeholder: "Foto Keripik Pisang",
    },
    {
      id: 5,
      name: "Anyaman Bambu (Perabot rumah tangga)",
      description: "Berbagai perabot rumah tangga dari anyaman bambu, hasil karya tangan masyarakat Gumawang.",
      image: "/images/produk/nampan.jpg",
      placeholder: "Foto Anyaman Bambu",
    },
  ]

  return (
    <div className="pt-20">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Produk Unggulan</h1>
          <p className="text-xl text-blue-100">Kebanggaan hasil bumi dan karya masyarakat Desa Gumawang</p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* First row - 3 products */}
          <div className="flex justify-center gap-8 flex-wrap mb-8">
            {products.slice(0, 3).map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-200 ease-in-out"
                style={{
                  width: "320px",
                  transform: "translateY(0px) scale(1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px) scale(1.025)"
                  e.currentTarget.style.boxShadow = "0 16px 32px -8px rgba(0, 0, 0, 0.18)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0px) scale(1)"
                  e.currentTarget.style.boxShadow =
                    "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
                }}
              >
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={`${product.name} Desa Gumawang`}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.target.style.display = "none"
                    e.target.nextSibling.style.display = "block"
                  }}
                />
                <PlaceholderImage
                  height="192px"
                  text={product.placeholder}
                  className="w-full"
                  style={{ display: "none" }}
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-green-600 font-semibold">{product.price}</span>
                    <Package className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Second row - 2 products centered */}
          <div className="flex justify-center gap-8 flex-wrap">
            {products.slice(3).map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-200 ease-in-out"
                style={{
                  width: "320px",
                  transform: "translateY(0px) scale(1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px) scale(1.025)"
                  e.currentTarget.style.boxShadow = "0 16px 32px -8px rgba(0, 0, 0, 0.18)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0px) scale(1)"
                  e.currentTarget.style.boxShadow =
                    "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)"
                }}
              >
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={`${product.name} Desa Gumawang`}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.target.style.display = "none"
                    e.target.nextSibling.style.display = "block"
                  }}
                />
                <PlaceholderImage
                  height="192px"
                  text={product.placeholder}
                  className="w-full"
                  style={{ display: "none" }}
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-green-600 font-semibold">{product.price}</span>
                    <Package className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Tertarik dengan Produk Kami?</h2>
          <p className="text-lg text-gray-600 mb-8">Hubungi kami untuk informasi lebih lanjut dan pemesanan</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors"
            >
              WhatsApp Kami
            </a>
            <a
              href="mailto:desagumawang@gmail.com"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Email Kami
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProdukUnggulan

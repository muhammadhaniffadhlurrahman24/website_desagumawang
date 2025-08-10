"use client"

import { useState } from "react"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Beranda from "./pages/Beranda"
import ProfilDesa from "./pages/ProfilDesa"
import Kebudayaan from "./pages/Kebudayaan"
import DetailKebudayaan from "./pages/DetailKebudayaan"
import ProdukUnggulan from "./pages/ProdukUnggulan"
import HubungiKami from "./pages/HubungiKami"

const App = () => {
  const [currentPage, setCurrentPage] = useState("beranda")

  const renderPage = () => {
    switch (currentPage) {
      case "beranda":
        return <Beranda setCurrentPage={setCurrentPage} />
      case "profil":
        return <ProfilDesa />
      case "kebudayaan":
        return <Kebudayaan setCurrentPage={setCurrentPage} />
      case "detail-kebudayaan-karnaval":
        return <DetailKebudayaan eventId="karnaval" setCurrentPage={setCurrentPage} />
      case "detail-kebudayaan-festival":
        return <DetailKebudayaan eventId="festival" setCurrentPage={setCurrentPage} />
      case "produk":
        return <ProdukUnggulan />
      case "kontak":
        return <HubungiKami />
      default:
        return <Beranda setCurrentPage={setCurrentPage} />
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main>{renderPage()}</main>
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  )
}

export default App

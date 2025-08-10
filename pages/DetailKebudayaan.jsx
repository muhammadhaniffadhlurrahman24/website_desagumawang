"use client"

import { useState, useEffect } from "react"

const DetailKebudayaan = ({ eventId, setCurrentPage }) => {
  const [event, setEvent] = useState(null)

  useEffect(() => {
    console.log("DetailKebudayaan: eventId =", eventId)
    
    if (!eventId) return
    
    // Define event data based on eventId
    const events = {
      karnaval: {
        id: "karnaval",
        title: "Karnaval Kemerdekaan",
        category: "Perayaan Nasional",
        date: "Menjelang 17 Agustus",
        organizer: "Seluruh Warga Desa",
        location: "Lapangan Desa Gumawang",
        time: "08:00 - 16:00 WIB",
        image: "/images/kebudayaan/karnaval-kemerdekaan.jpg",
        description: `Semangat kemerdekaan di Desa Gumawang selalu membara setiap tahunnya melalui Karnaval Kemerdekaan yang spektakuler. Jalanan desa berubah menjadi lautan merah putih, dipenuhi oleh partisipasi antusias dari semua kalangan, mulai dari anak-anak hingga orang dewasa.

Berbagai kreativitas ditampilkan dalam bentuk arak-arakan mobil hias, kostum unik yang merefleksikan kebhinekaan, serta penampilan drumband dari sekolah-sekolah setempat. Tidak ketinggalan, berbagai lomba khas 17-an seperti panjat pinang dan balap karung menambah kemeriahan acara.

Acara ini tidak hanya menjadi ajang hiburan semata, tetapi juga sebagai sarana untuk mengajarkan nilai-nilai patriotisme dan nasionalisme kepada generasi muda. Melalui karnaval ini, warga desa dapat mengekspresikan kecintaan mereka terhadap tanah air dengan cara yang kreatif dan meriah.`,
        quote: "Ini bukan hanya tentang lomba, tapi tentang merayakan kebersamaan dan mengingat jasa para pahlawan dengan cara yang gembira.",
        quoteAuthor: "Ketua Panitia",
        activities: [
          "Arak-arakan mobil hias",
          "Kostum unik bertema kemerdekaan",
          "Penampilan drumband sekolah",
          "Lomba panjat pinang",
          "Balap karung",
          "Lomba makan kerupuk",
          "Tarik tambang",
          "Pidato kemerdekaan"
        ],
        participants: [
          "Seluruh warga desa",
          "Karang Taruna",
          "Sekolah-sekolah setempat",
          "Kelompok seni budaya",
          "Pemerintah desa"
        ]
      },
      festival: {
        id: "festival",
        title: "Festival Seni dan Budaya",
        category: "Pertunjukan Seni",
        date: "Akhir Tahun",
        organizer: "Dewan Kesenian Desa",
        location: "Balai Desa Gumawang",
        time: "19:00 - 23:00 WIB",
        image: "/images/kebudayaan/festival-seni.jpg",
        description: `Festival Seni dan Budaya Desa Gumawang merupakan panggung utama bagi para seniman lokal untuk menampilkan bakat dan kreativitas mereka. Acara tahunan ini menjadi ajang unjuk kebolehan yang menampilkan berbagai kesenian tradisional hingga modern.

Festival ini tidak hanya menghadirkan pertunjukan tari tradisional yang memukau, tetapi juga musik tradisional, teater rakyat, dan berbagai bentuk seni kontemporer. Setiap pertunjukan dirancang untuk melestarikan warisan budaya sambil mengakomodasi perkembangan seni modern.

Melalui festival ini, generasi muda dapat belajar langsung dari para seniman senior tentang teknik dan filosofi di balik setiap gerakan tari, nada musik, dan ekspresi seni. Acara ini juga menjadi sarana untuk memperkenalkan budaya lokal kepada wisatawan dan masyarakat luas.`,
        quote: "Seni adalah cermin jiwa masyarakat. Melalui festival ini, kita tidak hanya menghibur, tetapi juga melestarikan identitas budaya kita.",
        quoteAuthor: "Ketua Dewan Kesenian",
        activities: [
          "Tari tradisional",
          "Musik gamelan",
          "Teater rakyat",
          "Pertunjukan wayang",
          "Seni lukis tradisional",
          "Pameran kerajinan",
          "Workshop seni",
          "Kompetisi seni"
        ],
        participants: [
          "Seniman lokal",
          "Sanggar seni",
          "Pelajar dan mahasiswa",
          "Komunitas seni",
          "Masyarakat umum"
        ]
      }
    }

    if (events[eventId]) {
      setEvent(events[eventId])
    }
  }, [eventId])

  if (!eventId) {
    return <div className="pt-20 text-center">Event ID tidak ditemukan</div>
  }

  if (!event) {
    return <div className="pt-20 text-center">Loading...</div>
  }

  return (
    <div className="pt-20 bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex text-sm text-gray-600">
                         <button 
               onClick={() => {
                 setCurrentPage("beranda")
                 window.scrollTo({ top: 0, behavior: 'smooth' })
               }}
               className="hover:text-green-700 cursor-pointer transition-colors"
             >
               Beranda
             </button>
             <span className="mx-2">/</span>
             <button 
               onClick={() => {
                 setCurrentPage("kebudayaan")
                 window.scrollTo({ top: 0, behavior: 'smooth' })
               }}
               className="hover:text-green-700 cursor-pointer transition-colors"
             >
               Kebudayaan
             </button>
            <span className="mx-2">/</span>
            <span className="text-gray-800 font-medium">{event.title}</span>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Left Column - Image */}
              <div className="h-96 md:h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">
                    {event.id === "karnaval" ? "🎉" : "🎭"}
                  </div>
                  <span className="text-gray-500">Foto {event.title}</span>
                </div>
              </div>

              {/* Right Column - Content */}
              <div className="p-8">
                <div className="mb-6">
                  <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    {event.category}
                  </span>
                  <h1 className="text-3xl font-bold text-gray-800 mb-4">{event.title}</h1>
                  
                  <div className="flex items-center text-sm text-gray-600 mb-4">
                    <span className="mr-6">📅 {event.date}</span>
                    <span>👥 {event.organizer}</span>
                  </div>
                </div>

                <div className="prose prose-gray max-w-none mb-6">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {event.description}
                  </p>
                </div>

                {/* Quote */}
                <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
                  <blockquote className="text-gray-700 italic mb-2">
                    "{event.quote}"
                  </blockquote>
                  <cite className="text-sm text-gray-600">- {event.quoteAuthor}</cite>
                </div>

                {/* Event Details */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-3">📍 Lokasi & Waktu</h3>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p><strong>Tempat:</strong> {event.location}</p>
                      <p><strong>Waktu:</strong> {event.time}</p>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-3">🎯 Kegiatan Utama</h3>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {event.activities.slice(0, 4).map((activity, index) => (
                        <li key={index}>• {activity}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Participants */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-800 mb-3">👥 Peserta</h3>
                  <div className="flex flex-wrap gap-2">
                    {event.participants.map((participant, index) => (
                      <span 
                        key={index}
                        className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
                      >
                        {participant}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                                     <button 
                     onClick={() => {
                       setCurrentPage("kebudayaan")
                       window.scrollTo({ top: 0, behavior: 'smooth' })
                     }}
                     className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 cursor-pointer transition-colors"
                   >
                     ← Kembali
                   </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetailKebudayaan 
"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"
export default function AdminPage() {
const router = useRouter()

useEffect(() => {
  kontrol()
}, [])

const kontrol = async () => {
  const { data } = await supabase.auth.getUser()

  if (!data.user) {
    router.push("/login")
  }
}
  const [kategoriler, setKategoriler] = useState<any[]>([])
  const [urunler, setUrunler] = useState<any[]>([])

  const [kategoriAdi, setKategoriAdi] = useState("")

  const [urunAdi, setUrunAdi] = useState("")
  const [fiyat, setFiyat] = useState("")
  const [aciklama, setAciklama] = useState("")
  const [kategoriId, setKategoriId] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  useEffect(() => {
    veriGetir()
  }, [])

  const veriGetir = async () => {
    const { data: kat } = await supabase.from("categories").select("*").order("created_at", { ascending: false })
    const { data: ur } = await supabase.from("products").select("*").order("created_at", { ascending: false })

    setKategoriler(kat || [])
    setUrunler(ur || [])
  }

  // 🔥 KATEGORİ EKLE
  const kategoriEkle = async () => {
    if (!kategoriAdi) return alert("Kategori boş")

    const { error } = await supabase.from("categories").insert([
      {
        name: kategoriAdi,
        slug: kategoriAdi.toLowerCase().replace(/\s+/g, "-")
      }
    ])

    if (!error) {
      setKategoriAdi("")
      veriGetir()
    } else {
      alert("Hata var")
    }
  }

  // 🔥 GÖRSEL YÜKLE
  const gorselYukle = async () => {
    if (!file) return null

    const fileName = `${Date.now()}.jpg`

    const { error } = await supabase.storage
      .from("urunler")
      .upload(fileName, file)


    const { data } = supabase.storage.from("urunler").getPublicUrl(fileName)

    return data.publicUrl
  }
const urunSil = async (id: string) => {

  const onay = confirm("Bu ürünü silmek istiyor musun?")
  if (!onay) return

  const { error } = await supabase
    .from("products")
    .delete()
    .eq("id", id)

  if (error) {
    alert("Silme hatası")
  } else {
    alert("Ürün silindi")
    veriGetir()
  }
}
  // 🔥 ÜRÜN EKLE
const urunEkle = async () => {

  if (!urunAdi || !fiyat || !kategoriId) {
    alert("Eksik alan var")
    return
  }

  if (!file) {
    alert("Görsel seçmeden ekleyemezsin")
    return
  }

  const imageUrl = await gorselYukle()

  if (!imageUrl) {
    alert("Görsel yüklenemedi")
    return
  }

  const { error } = await supabase.from("products").insert([
    {
      name: urunAdi,
      price: Number(fiyat),
      description: aciklama,
      category_id: kategoriId,
      image_url: imageUrl
    }
  ])

  if (error) {
    alert("Kayıt başarısız")
    return
  }

  // SADECE BAŞARILIYSA TEMİZLE
  setUrunAdi("")
  setFiyat("")
  setAciklama("")
  setKategoriId("")
  setFile(null)
  setPreview(null)

  alert("Ürün eklendi")
  veriGetir()
}

  return (
    <div className="min-h-screen bg-[#f7f7f5] px-6 py-10 font-sans text-zinc-800">

      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight">Admin Panel</h1>
        <p className="text-sm text-zinc-500 mt-1">Ürün ve kategorileri buradan yönet</p>
      </div>

      {/* GRID */}
      <div className="grid lg:grid-cols-3 gap-8">

        {/* 🔥 KATEGORİ PANEL */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">

          <h2 className="text-lg font-semibold mb-4">Kategori Ekle</h2>

          <input
            placeholder="Kategori adı"
            value={kategoriAdi}
            onChange={(e) => setKategoriAdi(e.target.value)}
            className="w-full border border-zinc-200 p-3 rounded-xl mb-3 focus:outline-none focus:ring-2 focus:ring-green-600"
          />

          <button
            onClick={kategoriEkle}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-medium"
          >
            Kategori Kaydet
          </button>

          {/* KATEGORİ LİSTE */}
          <div className="mt-6 space-y-2 max-h-[250px] overflow-y-auto">
            {kategoriler.map((k) => (
              <div key={k.id} className="text-sm bg-zinc-100 px-3 py-2 rounded-lg">
                {k.name}
              </div>
            ))}
          </div>

        </div>

        {/* 🔥 ÜRÜN EKLE */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm lg:col-span-2">

          <h2 className="text-lg font-semibold mb-6">Yeni Ürün Ekle</h2>

          <div className="grid md:grid-cols-2 gap-5">

            <div className="space-y-4">

              <input
                placeholder="Ürün adı"
                value={urunAdi}
                onChange={(e) => setUrunAdi(e.target.value)}
                className="w-full border border-zinc-200 p-3 rounded-xl focus:ring-2 focus:ring-green-600 outline-none"
              />

              <input
                placeholder="Fiyat"
                value={fiyat}
                onChange={(e) => setFiyat(e.target.value)}
                className="w-full border border-zinc-200 p-3 rounded-xl focus:ring-2 focus:ring-green-600 outline-none"
              />

              <select
                onChange={(e) => setKategoriId(e.target.value)}
                className="w-full border border-zinc-200 p-3 rounded-xl focus:ring-2 focus:ring-green-600 outline-none"
              >
                <option value="">Kategori seç</option>
                {kategoriler.map(k => (
                  <option key={k.id} value={k.id}>{k.name}</option>
                ))}
              </select>

              <textarea
                placeholder="Açıklama"
                value={aciklama}
                onChange={(e) => setAciklama(e.target.value)}
                className="w-full border border-zinc-200 p-3 rounded-xl focus:ring-2 focus:ring-green-600 outline-none"
              />

              <button
                onClick={urunEkle}
                className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-semibold tracking-wide"
              >
                Ürünü Kaydet
              </button>

            </div>

            {/* GÖRSEL */}
            <div className="border-2 border-dashed border-zinc-200 rounded-xl flex flex-col items-center justify-center p-6">

              {preview ? (
                <img src={preview} className="h-48 object-cover rounded-xl mb-4" />
              ) : (
                <p className="text-zinc-400 text-sm mb-4">Görsel seç</p>
              )}

              <input
                type="file"
                onChange={(e) => {
                  const f = e.target.files?.[0]
                  if (f) {
                    setFile(f)
                    setPreview(URL.createObjectURL(f))
                  }
                }}
              />
            </div>

          </div>

        </div>

      </div>

      {/* 🔥 ÜRÜN LİSTE */}
      <div className="mt-12">

        <h2 className="text-xl font-semibold mb-6">Ürünler</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {urunler.map(u => (
            <div key={u.id} className="bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-sm">

              <div className="h-40 bg-zinc-100">
                {u.image_url && (
                  <img src={u.image_url} className="w-full h-full object-cover" />
                )}
              </div>
<div className="p-4 space-y-2">
  <h3 className="text-sm font-medium">{u.name}</h3>
  <p className="text-green-600 font-semibold">{u.price} ₺</p>

  <button
    onClick={() => urunSil(u.id)}
    className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg text-sm"
  >
    Ürünü Sil
  </button>
</div>

            </div>
          ))}
        </div>

      </div>

    </div>
  )
}
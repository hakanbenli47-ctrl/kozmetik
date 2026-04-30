"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export default function AdminPage() {
const router = useRouter()
const [aktifTab, setAktifTab] = useState<"urun" | "kategori">("urun")
useEffect(() => {
kontrol()
}, [])

const kontrol = async () => {
const { data } = await supabase.auth.getUser()
if (!data?.user) {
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
const { data: kat, error: katErr } = await supabase
.from("categories")
.select("*")
.order("created_at", { ascending: false })

const { data: ur, error: urErr } = await supabase
  .from("products")
  .select("*")
  .order("created_at", { ascending: false })

if (katErr || urErr) {
  console.error("Veri çekme hatası", katErr || urErr)
  return
}

setKategoriler(kat || [])
setUrunler(ur || [])

}

const kategoriEkle = async () => {
if (!kategoriAdi.trim()) {
alert("Kategori boş")
return
}


const { error } = await supabase.from("categories").insert([
  {
    name: kategoriAdi,
    slug: kategoriAdi.toLowerCase().replace(/\s+/g, "-")
  }
])

if (error) {
  alert("Kategori eklenemedi")
  return
}

setKategoriAdi("")
veriGetir()


}

const gorselYukle = async () => {
  if (!file) return null

  try {
    // 🔥 RESMİ JPG'YE ÇEVİR
    const img = new Image()
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")

    const url = URL.createObjectURL(file)

    await new Promise((resolve) => {
      img.onload = resolve
      img.src = url
    })

    canvas.width = img.width
    canvas.height = img.height

    ctx?.drawImage(img, 0, 0)

    // 🔥 KALİTE DÜŞÜR (yükleme garantisi)
    const blob: Blob = await new Promise((resolve) =>
      canvas.toBlob(resolve as any, "image/jpeg", 0.7)
    )

    const newFile = new File([blob], `${Date.now()}.jpg`, {
      type: "image/jpeg",
    })

    const fileName = newFile.name

    const { error } = await supabase.storage
      .from("urunler")
      .upload(fileName, newFile)

    if (error) {
      console.error("Upload hata:", error)
      return null
    }

    const { data } = supabase.storage
      .from("urunler")
      .getPublicUrl(fileName)

    return data.publicUrl

  } catch (err) {
    console.error("Dönüştürme hatası:", err)
    return null
  }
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
  return
}

veriGetir()
}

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

setUrunAdi("")
setFiyat("")
setAciklama("")
setKategoriId("")
setFile(null)
setPreview(null)

veriGetir()
}

return ( <div className="min-h-screen bg-[#f7f7f5] px-4 sm:px-6 py-6 sm:py-10 text-zinc-800">


  {/* HEADER */}
  <div className="mb-8 sm:mb-10">
    <h1 className="text-2xl sm:text-3xl font-semibold">Admin Panel</h1>
    <p className="text-sm text-zinc-500 mt-1">
      Ürün ve kategorileri buradan yönet
    </p>
  </div>

  {/* GRID */}
<div className="bg-white border rounded-2xl p-4 sm:p-6 shadow-sm">

  {/* TAB */}
  <div className="flex gap-2 mb-6">
    <button
      type="button"
      onClick={() => setAktifTab("urun")}
      className={`flex-1 py-2 rounded-xl text-sm font-medium ${
        aktifTab === "urun"
          ? "bg-green-600 text-white"
          : "bg-zinc-100"
      }`}
    >
      Ürün Ekle
    </button>

    <button
      type="button"
      onClick={() => setAktifTab("kategori")}
      className={`flex-1 py-2 rounded-xl text-sm font-medium ${
        aktifTab === "kategori"
          ? "bg-green-600 text-white"
          : "bg-zinc-100"
      }`}
    >
      Kategori
    </button>
  </div>

  {/* ================= */}
  {/* ÜRÜN EKLE */}
  {/* ================= */}
  {aktifTab === "urun" && (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

      <div className="space-y-3">

        <input
          placeholder="Ürün adı"
          value={urunAdi}
          onChange={(e) => setUrunAdi(e.target.value)}
          className="w-full border p-3 rounded-xl"
        />

        <input
          placeholder="Fiyat"
          value={fiyat}
          onChange={(e) => setFiyat(e.target.value)}
          className="w-full border p-3 rounded-xl"
        />

        <select
          value={kategoriId}
          onChange={(e) => setKategoriId(e.target.value)}
          className="w-full border p-3 rounded-xl"
        >
          <option value="">Kategori seç</option>
          {kategoriler.map((k) => (
            <option key={k.id} value={k.id}>{k.name}</option>
          ))}
        </select>

        <textarea
          placeholder="Açıklama"
          value={aciklama}
          onChange={(e) => setAciklama(e.target.value)}
          className="w-full border p-3 rounded-xl"
        />

        <button
          type="button"
          onClick={urunEkle}
          className="w-full bg-green-700 text-white py-3 rounded-xl"
        >
          Ürün Ekle
        </button>

      </div>
<div className="flex flex-col gap-3">

  {/* ÜST BİLGİ */}
  <div>
    <p className="text-sm font-medium text-zinc-700">
      Ürün Görseli
    </p>
    <p className="text-xs text-zinc-400">
      JPG / PNG • Otomatik optimize edilir
    </p>
  </div>

  {/* UPLOAD ALANI */}
  <div className="relative border-2 border-dashed border-zinc-300 hover:border-green-500 transition rounded-xl bg-zinc-50 p-4 flex flex-col items-center justify-center min-h-[240px]">

    {/* PREVIEW */}
    {preview ? (
      <div className="w-full">
        <img
          src={preview}
          className="w-full h-48 object-cover rounded-xl mb-3"
        />

        {/* ALT AKSİYON */}
        <div className="flex justify-between text-xs">
          <button
            type="button"
            onClick={() => {
              setFile(null)
              setPreview(null)
            }}
            className="text-red-500"
          >
            Kaldır
          </button>

          <span className="text-zinc-400">
            Değiştirmek için tekrar tıkla
          </span>
        </div>
      </div>
    ) : (
      <div className="text-center">
        <p className="text-sm text-zinc-500 font-medium">
          Görsel seçmek için tıkla
        </p>
        <p className="text-xs text-zinc-400 mt-1">
          veya sürükleyip bırak
        </p>
      </div>
    )}

    {/* FULL CLICK AREA */}
    <input
      type="file"
      accept="image/*"
      className="absolute inset-0 opacity-0 cursor-pointer"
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
  )}

  {/* ================= */}
  {/* KATEGORİ */}
  {/* ================= */}
  {aktifTab === "kategori" && (
    <div className="max-w-md">

      <input
        placeholder="Kategori adı"
        value={kategoriAdi}
        onChange={(e) => setKategoriAdi(e.target.value)}
        className="w-full border p-3 rounded-xl mb-3"
      />

      <button
        type="button"
        onClick={kategoriEkle}
        className="w-full bg-green-600 text-white py-3 rounded-xl"
      >
        Kategori Ekle
      </button>

      <div className="mt-4 space-y-2 max-h-[200px] overflow-y-auto">
        {kategoriler.map((k) => (
          <div key={k.id} className="bg-zinc-100 px-3 py-2 rounded-lg text-sm">
            {k.name}
          </div>
        ))}
      </div>

    </div>
  )}

</div>

  {/* ÜRÜNLER */}
  <div className="mt-10">
  <h2 className="font-semibold mb-4">Ürünler</h2>

  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
    {urunler.map((u: any) => {

      // 🔥 açıklama garantili
      const desc = u.description || u.aciklama || "Açıklama yok"

      return (
        <div
          key={u.id}
          className="bg-white border rounded-xl overflow-hidden flex flex-col h-full"
        >

          {/* GÖRSEL */}
          <div className="h-36 bg-zinc-100">
            {u.image_url ? (
              <img
                src={u.image_url}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-xs text-zinc-400">
                Görsel yok
              </div>
            )}
          </div>

          {/* İÇERİK */}
          <div className="p-3 flex flex-col gap-1 flex-grow">

            {/* AD */}
            <p className="text-sm font-medium leading-tight">
              {u.name}
            </p>

            {/* FİYAT */}
            <p className="text-green-600 font-semibold text-sm">
              {u.price} ₺
            </p>

            {/* AÇIKLAMA */}
            <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2 min-h-[32px]">
              {desc}
            </p>

            {/* BUTON */}
            <button
              onClick={() => urunSil(u.id)}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-2 mt-auto rounded-lg text-xs transition"
            >
              Sil
            </button>

          </div>

        </div>
      )
    })}
  </div>
</div>

</div>

)
}

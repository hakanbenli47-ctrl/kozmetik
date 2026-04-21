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


const fileName = `${Date.now()}-${file.name}`

const { error } = await supabase.storage
  .from("urunler")
  .upload(fileName, file)

if (error) {
  console.error("Upload hata:", error)
  return null
}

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
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

    {/* KATEGORİ */}
    <div className="bg-white border rounded-2xl p-4 sm:p-6 shadow-sm">
      <h2 className="font-semibold mb-4">Kategori Ekle</h2>

      <input
        placeholder="Kategori adı"
        value={kategoriAdi}
        onChange={(e) => setKategoriAdi(e.target.value)}
        className="w-full border p-3 rounded-xl mb-3 focus:ring-2 focus:ring-green-600 outline-none"
      />

      <button
        onClick={kategoriEkle}
        className="w-full bg-green-600 text-white py-3 rounded-xl"
      >
        Kaydet
      </button>

      <div className="mt-4 space-y-2 max-h-[200px] overflow-y-auto">
        {kategoriler.map((k) => (
          <div key={k.id} className="bg-zinc-100 px-3 py-2 rounded-lg text-sm">
            {k.name}
          </div>
        ))}
      </div>
    </div>

    {/* ÜRÜN EKLE */}
    <div className="bg-white border rounded-2xl p-4 sm:p-6 shadow-sm lg:col-span-2">

      <h2 className="font-semibold mb-6">Yeni Ürün</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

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
            onClick={urunEkle}
            className="w-full bg-green-700 text-white py-3 rounded-xl"
          >
            Ürün Ekle
          </button>
        </div>

        {/* GÖRSEL */}
        <div className="border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-4">

          {preview ? (
            <img
              src={preview}
              className="w-full h-40 object-cover rounded-xl mb-3"
            />
          ) : (
            <p className="text-sm text-zinc-400">Görsel seç</p>
          )}

          <input
            type="file"
            accept="image/*"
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

  {/* ÜRÜNLER */}
  <div className="mt-10">
    <h2 className="font-semibold mb-4">Ürünler</h2>

    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {urunler.map((u) => (
        <div key={u.id} className="bg-white border rounded-xl overflow-hidden">

          <div className="h-32 bg-zinc-100">
            {u.image_url && (
              <img
                src={u.image_url}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <div className="p-3">
            <p className="text-sm">{u.name}</p>
            <p className="text-green-600 font-semibold">{u.price} ₺</p>

            <button
              onClick={() => urunSil(u.id)}
              className="w-full bg-red-500 text-white py-2 mt-2 rounded-lg text-sm"
            >
              Sil
            </button>
          </div>

        </div>
      ))}
    </div>
  </div>

</div>

)
}

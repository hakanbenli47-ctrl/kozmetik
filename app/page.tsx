import { supabase } from "@/lib/supabase";
import { Truck, Heart, MessageCircle, Phone, ArrowRight, ShieldCheck } from "lucide-react";

interface Category {
  id: string;
  name: string;
}

export default async function Home() {

  const { data: kategoriler } = await supabase
    .from("categories")
    .select("*");

  const { data: urunler } = await supabase
    .from("products")
    .select("*")
    .limit(6);

  return (
    <div className="bg-[#FAF9F6] text-zinc-800 font-sans">

      {/* ÜST BAR */}
      <div className="bg-pink-600 text-white text-center py-2 text-sm font-medium">
        🔥 Yeni sezon geldi • Stoklar sınırlı • Hemen sipariş ver
      </div>

      {/* HERO */}
      <section className="relative w-full h-[500px] flex items-center justify-center px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-white to-pink-50" />

        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-serif mb-4">
            Yeni Sezon <span className="text-pink-600">Kadın Giyim</span>
          </h1>

          <p className="text-gray-600 mb-6">
            En trend parçalar • Uygun fiyat • Kapıda ödeme
          </p>

          <a href="#urunler"
            className="bg-pink-600 text-white px-6 py-3 rounded-full inline-flex items-center gap-2">
            Ürünleri İncele <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* GÜVEN */}
      <section className="bg-white border-y">
        <div className="max-w-6xl mx-auto py-8 grid grid-cols-1 md:grid-cols-3 text-center gap-6">

          <div>
            <Truck className="mx-auto text-pink-600 mb-2" />
            <h4 className="font-semibold">Hızlı Kargo</h4>
            <p className="text-sm text-gray-500">Aynı gün gönderim</p>
          </div>

          <div>
            <ShieldCheck className="mx-auto text-pink-600 mb-2" />
            <h4 className="font-semibold">Kapıda Ödeme</h4>
            <p className="text-sm text-gray-500">Güvenli alışveriş</p>
          </div>

          <div>
            <Heart className="mx-auto text-pink-600 mb-2" />
            <h4 className="font-semibold">Kolay İade</h4>
            <p className="text-sm text-gray-500">Değişim garantisi</p>
          </div>

        </div>
      </section>

      {/* KATEGORİLER */}
      <section className="py-16 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl mb-6">Kategoriler</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {kategoriler?.map((k: Category) => (
            <div key={k.id} className="border rounded-xl py-4 hover:shadow transition">
              {k.name}
            </div>
          ))}
        </div>
      </section>

      {/* ÜRÜNLER */}
      <section id="urunler" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-2xl md:text-3xl text-center mb-10">
            🔥 En Çok Satanlar
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {urunler?.map((u: any) => {

              const desc = u.description || u.aciklama || "Yeni sezon şık ve rahat kombin parçası";

              return (
                <div key={u.id} className="border rounded-xl overflow-hidden flex flex-col">

                  {/* GÖRSEL */}
                  <div className="h-[220px] bg-gray-100">
                    <img
                      src={u.image_url}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* İÇERİK */}
                  <div className="p-3 flex flex-col flex-grow gap-1">

                    <h3 className="text-sm font-semibold leading-tight">
                      {u.name}
                    </h3>

                    <p className="text-pink-600 font-bold text-base">
                      {u.price} ₺
                    </p>

                    {/* AÇIKLAMA */}
                    <p className="text-xs text-gray-500 line-clamp-2 min-h-[32px]">
                      {desc}
                    </p>

                    {/* BUTON */}
                    <div className="mt-auto flex flex-col gap-2 pt-2">

                      <a
                        href={`https://wa.me/905528468802?text=${encodeURIComponent(
                          `${u.name} (${u.price} ₺) için sipariş vermek istiyorum`
                        )}`}
                        className="bg-green-500 text-white text-center py-2 rounded text-sm"
                      >
                        Sipariş Ver
                      </a>

                      <a
                        href="tel:+905528468802"
                        className="bg-gray-200 text-center py-2 rounded text-sm"
                      >
                        Ara
                      </a>

                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* YORUM */}
      <section className="py-16 text-center">
        <h2 className="text-2xl mb-6">Müşteri Yorumları</h2>
        <p className="text-gray-600">
          ⭐️⭐️⭐️⭐️⭐️ Ürünler çok kaliteli, kesinlikle tavsiye ederim
        </p>
      </section>

      {/* CTA */}
      <section className="bg-pink-600 text-white text-center py-16 px-4">
        <h2 className="text-2xl md:text-3xl mb-4">
          Stoklar Tükenmeden Sipariş Ver
        </h2>

        <a
          href={`https://wa.me/905528468802?text=${encodeURIComponent(
            "Merhaba, sitenizdeki ürünler için sipariş vermek istiyorum."
          )}`}
          className="bg-white text-pink-600 px-6 py-3 rounded-full font-semibold"
        >
          WhatsApp Sipariş
        </a>
      </section>

      {/* SABİT WHATSAPP */}
      <a
        href={`https://wa.me/905528468802`}
        className="fixed bottom-4 right-4 bg-green-500 text-white p-4 rounded-full shadow-lg"
      >
        <MessageCircle />
      </a>

    </div>
  );
}
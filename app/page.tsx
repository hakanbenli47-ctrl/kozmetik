import { supabase } from "@/lib/supabase";
import { 
  Leaf, 
  Truck, 
  Heart, 
  MessageCircle, 
  Phone, 
  Star, 
  ArrowRight, 
  ShieldCheck 
} from "lucide-react";

// 1. TypeScript Arayüzleri (Daha güvenli kod için)
interface Category {
  id: string;
  name: string;
  icon?: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  image_url?: string;
  description?: string;
  is_popular?: boolean;
}

export default async function Home() {
  // Supabase verilerini çekme ve hata yönetimi
  const { data: kategoriler, error: catError } = await supabase
    .from("categories")
    .select("*");

  const { data: urunler, error: prodError } = await supabase
    .from("products")
    .select("*")
    .limit(6);

  return (
    <div className="bg-[#FAF9F6] text-zinc-800 font-sans selection:bg-green-200">
      
      {/* ÜST BİLDİRİM BARI (Aciliyet ve Kampanya) */}
    <div className="bg-green-800 text-white text-xs md:text-sm text-center py-2 px-4 font-medium tracking-wide">
  ✨ Özenle üretilmiş doğal kozmetik ürünleri • Senin için hazır
</div>

      {/* HERO BÖLÜMÜ (Daha vurucu ve premium) */}
      <section className="relative w-full h-[600px] flex items-center justify-center px-6 overflow-hidden">
        {/* Arka plan efekti */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-100/80 via-[#FAF9F6] to-stone-200/50" />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-green-200/30 rounded-full blur-3xl" />
        
        <div className="relative z-10 max-w-3xl text-center flex flex-col items-center">
          <span className="text-green-700 font-semibold tracking-wider text-sm mb-4 uppercase flex items-center gap-2">
            <Leaf size={16} /> %100 Doğal ve Katkısız
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-zinc-900 mb-6 leading-tight">
            Doğanın Gücüyle <br /> <span className="text-green-700 italic">Güzelliğini</span> Keşfet
          </h1>
          <p className="text-lg text-zinc-600 mb-10 max-w-xl mx-auto">
            Kimyasallardan uzak, bitkisel özlerle zenginleştirilmiş el yapımı sabun, krem ve bakım ürünleriyle cildinize hak ettiği değeri verin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a href="#urunler" className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-full shadow-lg shadow-green-700/20 transition-all font-medium flex items-center justify-center gap-2 group">
              Ürünleri İncele <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* GÜVEN ALANI (Siparişe İkna Etmek İçin Üste Alındı) */}
      <section className="border-y border-stone-200 bg-white">
        <div className="max-w-6xl mx-auto py-8 px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-stone-200">
          <div className="flex flex-col items-center pt-4 md:pt-0">
            <ShieldCheck className="text-green-600 mb-3" size={32} strokeWidth={1.5} />
            <h4 className="font-semibold text-zinc-800">Bakanlık Onaylı</h4>
            <p className="text-sm text-zinc-500 mt-1">Tüm ürünlerimiz test edilmiştir</p>
          </div>
          <div className="flex flex-col items-center pt-4 md:pt-0">
            <Truck className="text-green-600 mb-3" size={32} strokeWidth={1.5} />
            <h4 className="font-semibold text-zinc-800">Hızlı ve Güvenli Kargo</h4>
            <p className="text-sm text-zinc-500 mt-1">Saat 14:00'e kadar aynı gün kargo</p>
          </div>
          <div className="flex flex-col items-center pt-4 md:pt-0">
            <Heart className="text-green-600 mb-3" size={32} strokeWidth={1.5} />
            <h4 className="font-semibold text-zinc-800">Cilt Dostu İçerik</h4>
            <p className="text-sm text-zinc-500 mt-1">Hassas ciltler için özel formül</p>
          </div>
        </div>
      </section>

      {/* KATEGORİLER */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif text-zinc-900 mb-3">İhtiyacına Göre Seç</h2>
          <p className="text-zinc-500">Cilt tipinize ve rutininize en uygun seriyi keşfedin.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {kategoriler?.map((k: Category) => (
            <div key={k.id} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-stone-100 hover:border-green-300 hover:shadow-md transition cursor-pointer group">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-green-50 group-hover:bg-green-100 transition-colors flex items-center justify-center text-green-700">
                <Leaf size={24} strokeWidth={1.5} />
              </div>
              <p className="font-medium text-zinc-800">{k.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ÖNE ÇIKAN ÜRÜNLER */}
      <section id="urunler" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif text-zinc-900 mb-3">En Çok Sevilenler</h2>
            <p className="text-zinc-500">Müşterilerimizin vazgeçemediği doğa harikaları.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {urunler?.map((u: Product) => (
              <div key={u.id} className="group rounded-2xl bg-white border border-stone-100 overflow-hidden hover:shadow-xl transition-all duration-300 relative flex flex-col">
                
                {/* Popüler Etiketi */}
                {u.is_popular && (
                  <span className="absolute top-4 left-4 bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full z-10">
                    Çok Satan
                  </span>
                )}

                {/* Ürün Görseli (Placeholder destekli) */}
                <div className="h-[250px] bg-stone-100 relative overflow-hidden flex items-center justify-center">
                  {u.image_url ? (
                    <img src={u.image_url} alt={u.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="text-stone-300"><Leaf size={48} /></div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-zinc-800">{u.name}</h3>
                    <span className="text-xl font-bold text-green-700">{u.price} ₺</span>
                  </div>
                  <p className="text-zinc-500 text-sm mb-6 flex-grow line-clamp-2">
                    {u.description || "Tamamen doğal içeriklerle hazırlanmış, cildinizi besleyen özel formül."}
                  </p>

                  <div className="flex flex-col gap-3">
                    <a
                      href={`https://wa.me/905432262284?text=${encodeURIComponent(
                        `Merhaba, sitenizden ${u.name} (${u.price} ₺) ürünü hakkında bilgi almak ve sipariş vermek istiyorum.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center gap-2 py-3 rounded-xl transition-colors font-medium shadow-sm shadow-green-200"
                    >
                      <MessageCircle size={20} /> Sipariş Ver
                    </a>
                    <a
                      href="tel:+905432262284"
                      className="w-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors font-medium"
                    >
                      <Phone size={20} /> Bilgi Al
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MÜŞTERİ YORUMLARI (Social Proof - Dönüşüm İçin Kritik) */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
         <div className="text-center mb-12">
            <h2 className="text-3xl font-serif text-zinc-900 mb-3">Müşterilerimiz Ne Diyor?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
             {[
               { name: "Ayşe Y.", text: "Sabunlar bir harika! Cildimdeki kuruluk tamamen geçti. Kesinlikle tavsiye ederim." },
               { name: "Merve K.", text: "Kargom ertesi gün elime ulaştı. Paketleme çok özenliydi ve hediyeniz için teşekkürler!" },
               { name: "Zeynep A.", text: "Kremlerin kokusu inanılmaz. Tamamen doğal olduğunu hissiyatından bile anlıyorsunuz." }
             ].map((review, i) => (
               <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                 <div className="flex text-amber-400 mb-4">
                   <Star fill="currentColor" size={18} />
                   <Star fill="currentColor" size={18} />
                   <Star fill="currentColor" size={18} />
                   <Star fill="currentColor" size={18} />
                   <Star fill="currentColor" size={18} />
                 </div>
                 <p className="text-zinc-600 mb-4 italic">"{review.text}"</p>
                 <p className="font-semibold text-zinc-800 text-sm">— {review.name}</p>
               </div>
             ))}
          </div>
      </section>

      {/* CTA (Harekete Geçirici Son Mesaj) */}
      <section className="py-24 px-6 bg-green-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-4xl font-serif mb-6">Cildiniz En İyisini Hak Ediyor</h2>
          <p className="text-green-100/80 mb-10 text-lg">
            Siparişlerinizi WhatsApp üzerinden anında oluşturabilir, merak ettiğiniz tüm soruları cilt bakım uzmanlarımıza sorabilirsiniz.
          </p>
          <a 
            href="https://wa.me/905432262284" 
            target="_blank"
            className="inline-flex items-center gap-2 bg-white text-green-900 px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl"
          >
            <MessageCircle size={24} /> WhatsApp'tan Ulaşın
          </a>
        </div>
      </section>

    </div>
  );
}
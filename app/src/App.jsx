import { useState } from 'react';
import ContactForm from './ContactForm.jsx';
import Calculator from './Calculator.jsx';

const name = 'Boyacı Kapında';

const services = [
  {
    title: 'İç Cephe Boyama',
    desc: 'Evinizin veya iş yerinizin duvarlarını modern renk paletleriyle, kusursuz işçilik ve özenli maskeleme ile yeniliyoruz.',
    icon: '🏠'
  },
  {
    title: 'Dış Cephe Mantolama',
    desc: 'Isı yalıtımı ve estetik dış görünüm için profesyonel mantolama, cephe kaplama ve boya çözümleri sunuyoruz.',
    icon: '🏢'
  },
  {
    title: 'Alçıpan',
    desc: 'Duvar ve tavan yüzeylerindeki pürüzleri gidererek kusursuz düzlükte ve boyaya hazır zeminler elde ediyoruz.',
    icon: '✨'
  },
  {
    title: 'Kartonpiyer Uygulamaları',
    desc: 'Klasik ve modern mekanlar için dekoratif kartonpiyer, stropiyer, kemer ve çıtalama uygulamaları.',
    icon: '🏛️'
  }
];

const highlights = [
  {
    title: 'Ücretsiz Keşif',
    desc: 'Mekanınızı yerinde inceliyor, ölçü alıyor ve size en net bütçe planını hiçbir ücret talep etmeden sunuyoruz.',
    icon: '🔍'
  },
  {
    title: 'Hızlı ve Profesyonel Teslimat',
    desc: 'Uzman usta kadromuzla dairenizi hızla ve titizlikle boyayıp tertemiz teslim ediyoruz.',
    icon: '⚡'
  },
  {
    title: 'Temiz İşçilik Prensibi',
    desc: 'Mobilya ve zeminlerinizi tamamen koruma örtüleriyle kapatıyor, iş bitiminde en ufak bir leke bırakmadan temizliyoruz.',
    icon: '🛡️'
  }
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-orange-500 to-amber-400 text-slate-950 font-black shadow-lg shadow-orange-500/20">B</span>
            <span>{name}</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#hizmetler" className="hover:text-orange-400 transition">Hizmetler</a>
            <a href="#avantajlar" className="hover:text-orange-400 transition">Öne Çıkanlar</a>
            <a href="#hesaplama" className="hover:text-orange-400 transition">Maliyet Hesapla</a>
            <a href="#iletisim" className="hover:text-orange-400 transition">İletişim</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a 
              href="#iletisim" 
              className="rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 transition shadow-lg shadow-orange-500/25 active:scale-95"
            >
              Hemen Teklif Al
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white focus:outline-none"
            aria-label="Menü"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-slate-800 bg-slate-900 px-6 py-5 space-y-4">
            <a 
              href="#hizmetler" 
              onClick={() => setMobileMenuOpen(false)} 
              className="block text-slate-200 font-medium hover:text-orange-400"
            >
              Hizmetler
            </a>
            <a 
              href="#avantajlar" 
              onClick={() => setMobileMenuOpen(false)} 
              className="block text-slate-200 font-medium hover:text-orange-400"
            >
              Öne Çıkanlar
            </a>
            <a 
              href="#hesaplama" 
              onClick={() => setMobileMenuOpen(false)} 
              className="block text-slate-200 font-medium hover:text-orange-400"
            >
              Maliyet Hesapla
            </a>
            <a 
              href="#iletisim" 
              onClick={() => setMobileMenuOpen(false)} 
              className="block text-slate-200 font-medium hover:text-orange-400"
            >
              İletişim
            </a>
            <a 
              href="#iletisim" 
              onClick={() => setMobileMenuOpen(false)} 
              className="block text-center rounded-xl bg-orange-500 py-3 font-semibold text-white shadow-lg shadow-orange-500/20"
            >
              Hemen Teklif Al
            </a>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-28 md:pt-32 md:pb-36 bg-gradient-to-b from-indigo-950 via-slate-950 to-slate-950">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-indigo-600/10 blur-[120px] pointer-events-none rounded-full" />
          
          <div className="mx-auto max-w-7xl px-6 relative z-10 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/25 text-orange-400 text-xs font-semibold uppercase tracking-wider mb-6">
                <span>✨ Türkiye'nin Profesyonel Boya ve Tadilat Platformu</span>
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl leading-[1.1] text-balance">
                Evinize Canlılık, <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">Hayatınıza Renk Katın</span>
              </h1>
              <p className="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed">
                Türkiye'deki ev ve iş yeri sahipleri ile serbest çalışan alanında uzman boya-tadilat ustalarını güvenli, şeffaf ve hızlı bir şekilde buluşturuyoruz.
              </p>
              
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a 
                  href="#iletisim" 
                  className="rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 font-bold text-white shadow-xl shadow-orange-500/25 hover:from-orange-600 hover:to-amber-600 transition transform hover:-translate-y-0.5"
                >
                  Hemen Teklif Al
                </a>
                <a 
                  href="#hesaplama" 
                  className="rounded-2xl bg-slate-900/80 border border-slate-700 px-8 py-4 font-semibold text-slate-200 hover:bg-slate-800 hover:text-white transition"
                >
                  Maliyet Hesapla
                </a>
              </div>
            </div>

            {/* Quick Calculator inside Hero */}
            <div id="hesaplama" className="lg:col-span-5">
              <Calculator />
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="hizmetler" className="py-24 bg-slate-900/50 border-t border-slate-800/60">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-3">Hizmetlerimiz</h2>
              <h3 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Uzman Kadromuzla Sunduğumuz Çözümler</h3>
              <p className="mt-4 text-slate-400">Her biri alanında deneyimli ustalarımızla mülkünüzün ihtiyaç duyduğu tüm boya ve yenileme işlemlerini profesyonellikle gerçekleştiriyoruz.</p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service, idx) => (
                <div 
                  key={idx}
                  className="group rounded-2xl bg-slate-900 border border-slate-800/80 p-8 hover:border-orange-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                      {service.icon}
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3 group-hover:text-orange-400 transition">{service.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{service.desc}</p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-slate-800 flex items-center text-xs font-semibold text-orange-400 group-hover:translate-x-1 transition-transform">
                    <a href="#iletisim" className="flex items-center gap-1.5">Teklif al &rarr;</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Highlights / Features Section */}
        <section id="avantajlar" className="py-24 bg-slate-950 border-t border-slate-800/60">
          <div className="mx-auto max-w-7xl px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-3">Öne Çıkanlar</h2>
              <h3 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Neden Boyacı Kapında?</h3>
              <p className="mt-4 text-slate-400">Müşteri memnuniyetini en üst düzeyde tutan çalışma prensiplerimizle fark yaratıyoruz.</p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {highlights.map((item, idx) => (
                <div 
                  key={idx}
                  className="rounded-2xl bg-gradient-to-b from-slate-900 to-indigo-950/30 border border-slate-800 p-8 relative overflow-hidden group hover:border-orange-500/40 transition"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-full pointer-events-none group-hover:bg-orange-500/10 transition" />
                  <div className="w-12 h-12 rounded-xl bg-indigo-900/50 border border-indigo-700/50 flex items-center justify-center text-2xl mb-6 shadow-inner">
                    {item.icon}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-3">{item.title}</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact / Lead Section */}
        <section id="iletisim" className="py-24 bg-slate-900/60 border-t border-slate-800/60 relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(249,115,22,0.05),transparent_50%)] pointer-events-none" />
          
          <div className="mx-auto max-w-7xl px-6 relative z-10">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <h2 className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-3">İletişim & Teklif</h2>
                <h3 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Hemen Teklif Alın</h3>
                <p className="mt-4 text-slate-300 leading-relaxed">
                  Ev veya iş yeriniz için profesyonel boya ve tadilat hizmeti almak istiyorsanız formu doldurun; ekibimiz en kısa sürede sizinle iletişime geçsin.
                </p>
                
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-4 text-slate-300">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">📍</div>
                    <div>
                      <strong className="block text-white text-sm">Hizmet Bölgesi</strong>
                      <span className="text-sm text-slate-400">Türkiye Geneli</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-slate-300">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">⚡</div>
                    <div>
                      <strong className="block text-white text-sm">Hızlı Dönüş</strong>
                      <span className="text-sm text-slate-400">En kısa sürede geri arama</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-12 px-6">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500 text-slate-950 font-bold text-xs">B</span>
            <span className="font-bold text-white">{name}</span>
            <span className="ml-2">&copy; {new Date().getFullYear()} Tüm hakları saklıdır.</span>
          </div>
          <div className="flex gap-6">
            <a href="#hizmetler" className="hover:text-orange-400 transition">Hizmetler</a>
            <a href="#avantajlar" className="hover:text-orange-400 transition">Öne Çıkanlar</a>
            <a href="#hesaplama" className="hover:text-orange-400 transition">Maliyet Hesapla</a>
            <a href="#iletisim" className="hover:text-orange-400 transition">İletişim</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

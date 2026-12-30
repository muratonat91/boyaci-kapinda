# Boyacı Kapında (PRJ-006)

Mod: static. Uygulama kodu `app/` klasöründedir; npm komutlarını orada çalıştır.

## Kurallar
- Kullanıcıya asla soru sorma. Eksik detaylarda en mantıklı tasarım ve mimari varsayımı yap.
- Sadece bu proje klasörü içinde çalış; üst dizinlere veya .env şifrelerine dokunma.
- docs/PLAN.md varsa önce onu oku; mimariyi ve dosya düzenini ona göre sürdür, değişirse güncelle.
- Kodu küçük dosyalara böl: her ekran, bileşen ve sunucu konusu (rota grubu) ayrı dosyada, dosya başına en çok yaklaşık 250 satır. Yalnızca işinle ilgili dosyaları oku.
- Bitirmeden önce `cd app && npm run build` komutunun hatasız çalıştığından emin ol.
- Gereksiz paket yükleme; minimum token ve temiz modüler kod yaz.
- Vite `base: './'` ayarını koru. Varlık adreslerini göreli yaz (başında / yok); site hem kök domainde hem /preview/<slug>/ altında çalışır. Sayfa yönlendirmesi gerekirse hash (#/) kullan.
- localStorage ve cookie önizlemede kapalı olabilir; erişimi try/catch ile sar ve belleğe düş.
- Git commit atma; fabrika kendisi atar.
- İletişim/teklif formları için harici SMTP kurma; formu tam olarak `/api/lead` adresine (başında / ile) JSON POST et, hazır ContactForm.jsx içindeki gönderim kodunu koru (project_code: import.meta.env.VITE_PROJECT_CODE).
- Bu proje statiktir: sunucu kodu ekleme, çıktı `app/dist` klasörüdür.
- `src/main.jsx` içindeki ziyaret sayacını koru.
- İstekte verilmeyen hiçbir somut bilgiyi yazma: adres, telefon, kuruluş yılı, deneyim süresi, müşteri sayısı, puan, müşteri yorumu. "15+ yıl", "10k+ müşteri" gibi sayaçlar koyma; bilgi yoksa o bölümü hiç ekleme. Temsili/örnek diye de uydurma.
- Güvenlik başlıkları (CSP) açıktır: satır içi betik, dış adresten betik, eval, dangerouslySetInnerHTML ve innerHTML kullanma; koda gizli anahtar yazma. Yayından önce otomatik denetlenir.
- Proje kökündeki `README.md` sitenin GitHub'daki tanıtımıdır. Yoksa yaz, yaptığın değişiklik onu eskittiyse güncelle: `# Ad`, siteyi anlatan tek cümle, `![Ana sayfa](ekran.png)` (resmi fabrika koyar), "Neler var" maddeleri, klasörler ve çalıştırma. Sade Türkçe yaz; şifre, anahtar ve e-posta yazma.

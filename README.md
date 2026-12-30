# Boyacı Kapında

Boya ve tadilat yaptırmak isteyenlerin yaklaşık maliyeti hesaplayıp teklif istediği tanıtım sitesi.

![Ana sayfa](ekran.png)

| | |
| --- | --- |
| Canlı adres | https://boyaci-kapinda.87-192-37-55.sslip.io/ |
| Tür | Tanıtım sitesi |
| Kod | PRJ-006 |

## Neler var

- Oda sayısı, boya türü ve tavan seçimine göre anında tahmini bütçe
- Hizmetler: iç cephe boyama, dış cephe mantolama, alçıpan, kartonpiyer
- Teklif formu

## Klasörler

- `app/src`: arayüz (React, Tailwind)

## Bilgisayarda çalıştırma

```
cd app
npm install
npm run build
npx vite preview
```

Form mesajları fabrika panelindeki **Talepler** sayfasına düşer; bilgisayarda çalıştırınca gönderilmez.

## Notlar

- Hesaplanan tutar örnek bir tahmindir, gerçek fiyat listesine dayanmaz.

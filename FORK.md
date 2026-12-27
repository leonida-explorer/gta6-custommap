# Leonida haritası (çevrimdışı kopya)

Bu repo, [Open GTA 6 Map](https://github.com/fbritoferreira/gta6) projesinin kişisel bir kopyasıdır. Harita, veriler ve
görseller o projeden gelir (CC BY 4.0). Bu kopyada değişenler:

- **Tam çevrimdışı:** Seçenekler → Çevrimdışı kullanım → **Tümünü indir**. Bütün harita, işaretler ve ekran görüntüleri
  (yaklaşık 250 MB) cihaza iner; sonrasında internet gerekmez. **Güncellemeleri indir** sadece değişen dosyaları indirir.
- **Takip ve dış bağlantı yok:** Google Analytics/Tag Manager kaldırıldı; yazı tipleri Google Fonts yerine bu sitenin
  içinden yüklenir (`public/fonts`, SIL OFL). Harita açılırken başka bir sunucuya istek gitmez.
- **Türkçe arayüz:** Arayüz, kategoriler ve yer türleri Türkçe (varsayılan). Yer adları ve açıklamalar şimdilik İngilizce.
- **Uygulama gibi kurulum:** iPad'de Safari → Paylaş → Ana Ekrana Ekle; PC'de Chrome/Edge → Uygulamayı yükle;
  Android'de Chrome → Uygulamayı yükle.
- **Otomatik veri güncellemesi:** `.github/workflows/fork-pages.yml` her pazartesi ana projedeki yeni verileri bu
  repoya alır (`scripts/fork-sync.sh`), siteyi yeniden derleyip `gh-pages` dalına yayınlar.

Kendi eklenen dosyalar `fork:` yorumuyla işaretli; ana projeden gelen dosyalardaki değişiklikler birkaç satırla sınırlı,
böylece güncellemeler çakışmadan birleşir.

## Search shows only its results

While the panel's search box has text, the map draws only the matching locations and ignores every filter; clearing the box restores the view. The logic is in `src/searchOnly.ts`, and the pill shown when the panel is closed is `src/components/SearchPill.tsx`.

## Garage notes

Garage popups show when each garage can be had, until when, and how, in Turkish. The text is in `src/garageNotes.ts`, keyed by location id; other languages keep the synced description.

# Ankara Konut Karar Laboratuvarı — karar kaydı ve yol haritası

## Amaç
Bir aile için bir adet uygun, güvenli konut bulmak; ürün veya satış tahmini iddiası değil. Ames Iowa satış modelleri Türkiye’ye taşınmaz. Hesap deterministiktir, gelecek varsayımları değildir. Kullanıcı verileri public repo içine yazılmaz. 

## R0–R7 kabul ölçütleri
- R0: Peşin alım ve kirada kalma aynı bütçe, para birimi, net getiri ve zaman ufkunda. Yıllık gider/bakiye ve rezerv uyarısı. Durum: simülatör hazır; aile parametreleri girilecek.
- R1: Sahibinden/Emlakjet kayıtlı alarm, manuel veya lisanslı veri. Tapusor ücretsiz deneme/teyit (fiyat, gecikme, kapsama, orijinal ilana erişim ve saklama hakkı). 100 ilanlık 7 günlük pilot; hedef ≥%90 kapsama, ≤5 dk medyan gecikme, ≥%95 kaynak ilana erişim. Durum: bekliyor.
- R2: Ankara Çankaya Yıldız/Ayrancı/Dikmen/Öveçler yaşam taraması; Yenimahalle/Etimesgut/Keçiören/Mamak/Sincan yatırım taraması başlangıç hipotezidir. Aynı mikro konum, alan türü, oda, yaş, kat ve durumla karşılaştır, kopyaları ayır. Tarih ve kaynak kaydı; 30–90 günlük pencere; ≥10 bağımsız emsal başlangıç eşiği. Durum: bekliyor.
- R3: Gerçekleşen satış/son ilan fiyatı oranı için izinli, eşleşmiş ve belgeli çiftler; ekspertiz ve beyan ayrı. İlan kalkması satış değildir. Segment bazında medyan ve yüzdelikler; az veri ise belirsizliği ilan et. Durum: varsayımlı hesap hazır, gerçek kalibrasyon yok.
- R4: Zaman bazlı holdout, MAE, medyan mutlak yüzde hata, yönlü hata, aralık kapsaması. Veri sızıntısı yok; gerçekleşmiş satış yoksa model sadece ilan fiyatını öğrenir. Durum: bekliyor.
- R5: Alt senaryo değerinden toplam satın alma masrafını düş; marjdan azsa bekle/pazarlık; kanıt eksikse incele. Ayrı yatırım/yaşam profili; yıllık net kira, boşluk, aidat, bakım, likidite, ulaşım. Durum: temel teklif hesabı hazır, otomatik puanlama yok.
- R6: Tapu/iskan/takyidat, satıcı yetkisi ve mühendislik incelemesi, masraf teklifleri; kritik risk veto. Durum: saha aşaması.
- R7: Adayların ve kararların gerekçeli kaydı; 7 gün pilot, 30 gün veri, 90 gün fırsat gözlemi. Durum: bekliyor.

## Veri şeması (öneri)
listing_id, source_url, observed_at, first_seen, last_seen, seller_type, province, district, neighborhood, area_value, area_type, rooms, age, floor, condition, ask_price, currency, renovation_cost, monthly_rent_estimate, evidence_type, verified_sale_price, sale_date, duplicate_group, status. Kişisel iletişim bilgilerini toplama veya repoya koyma. İzinli kaynak ve veri saklama koşullarını doğrula.

## Deterministik hesap
Yıl sonu bakiyesi = önceki bakiye × (1+r) + ortak yıllık bütçe − yıllık barınma gideri. Malik başlangıç bakiyesi = sermaye − peşin bedel − ilk masraf. Net servet = finansal bakiye + tahmini ev değeri × (1−satış gider oranı). Kiracı net serveti sadece finansal bakiye. Kredi, satış vergisi, ayrı rezerv getirisi ve yıl içi nakit akışı sonraki sürüm; aynı para birimi kullanılır.
Alt değer = emsal m² medyanı × alan × (1−yüksek varsayımsal pazarlık indirimi) × (1−hata tamponu). Azami teklif = alt değer × (1−istenen marj) − masraflar. Bu aralık istatistiksel güven aralığı değil.
## Doğrulama
Örnek model: 100.000 USD sermaye, 90.000 ev, 4.000 masraf, 600 kira, 100 malik gideri, 600 ortak bütçe, 5 yıl, %3 fiyat artışı, %6 net getiri, %3 satış masrafı → yaklaşık 143.057 USD malik ve 133.823 USD kiracı. Sekiz model kontrolü ve UI JS sözdizimi kontrolü yapıldı; tarayıcı testi ve yayın henüz yok.

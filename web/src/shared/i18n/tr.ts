import type { Dict } from './ar';

// Türkçe - Türkiye'deki ve Körfez'deki Türkçe konuşan kullanıcılar için
export const tr: Dict = {
  brandTag: "BAE genelinde araç kiralama",
  nav: { locations: 'Lokasyonlar', companies: 'Firmalar', notifications: 'Bildirimler', search: 'Araçlara göz at', login: 'Giriş yap', register: 'Hesap oluştur', logout: 'Çıkış yap', myBookings: 'Rezervasyonlarım', account: 'Hesabım' },
  lang: { switchTo: 'Dil' },
  common: {
    loading: 'Yükleniyor…', retry: 'Tekrar dene', error: 'Yüklenemedi', networkError: 'Sunucuya ulaşılamadı', reference: 'Referans',
    any: 'Tümü', reviews: 'değerlendirme', perDay: '/ gün', perHour: '/ saat', from: 'başlayan', seats: 'koltuk', km: 'km',
    unlimited: 'Sınırsız', back: 'Geri', next: 'Sonraki', prev: 'Önceki', page: 'Sayfa', of: '/', close: 'Kapat'
  },
  search: {
    city: 'Şehir', anyCity: 'Tüm şehirler', type: 'Araç tipi', anyType: 'Tüm tipler', pickup: 'Teslim alma', return: 'İade',
    submit: 'Ara', datesHint: 'Saatler BAE yerel saatidir', invalidRange: 'İade, teslim almadan sonra olmalı'
  },
  home: {
    offersTitle: 'Kaçırılmayacak fırsatlar', offerEnds: '{d} tarihine kadar', offerCta: 'Fırsatı gör', couponLabel: 'Kod', copied: 'Kod kopyalandı',
    voicesTitle: 'Yolculuktan sonra söyledikleri', voicesNote: 'Platformda rezervasyonunu tamamlayan müşterilerin değerlendirmelerinden',
    faqTitle: 'Rezervasyondan önce', faqText: 'Müşterilerin ilk rezervasyondan önce en çok sorduğu sorular.', faqAll: 'Tüm sorular',
    heroNew: 'Yeni', heroBadge: 'BAE’nin araç kiralama platformu',
    ctaTitle: 'Yola çıkmaya hazır mısınız?', ctaText: 'BAE\'deki doğrulanmış kiralama şirketlerinden dakikalar içinde karşılaştırın ve rezervasyon yapın.', copyCode: 'Kodu kopyala', offerSave: 'Tasarruf',
    heroTitle: 'Yolun keyfini\ntarzınızla çıkarın',
    heroText: 'Doğrulanmış kiralama firmalarının araçlarını tek yerde karşılaştırın; KDV dahil net fiyatlarla bir dakikada rezervasyon yapın — şubeden teslim alın ya da kapınıza gelsin.',
    explore: 'Araçları keşfet', howCta: 'Nasıl çalışır?',
    chipVerified: 'Doğrulanmış firmalar', chipVerifiedSub: 'Yayından önce incelenir', chipDelivery: 'Aracınız kapınıza gelir',
    typesTitle: 'Ne süreceksiniz?',
    howTitle: 'Direksiyona üç adımda geçin',
    how1: 'Aracı seçin', how1Text: 'Şehir ve tarihe göre arayın; tür, fiyat, koltuk ve puana göre filtreleyin.',
    how2: 'Güvenle rezervasyon ve ödeme', how2Text: 'Ödemeden önce tam fiyat dökümü: kira, ekstralar, sigorta ve KDV.',
    how3: 'Anahtarları alın', how3Text: 'Şubeden ya da teslimatla; teslim ve iadede fotoğraflı kontrol.',
    featuredTitle: 'Haftanın seçkileri', viewAll: 'Tümünü gör', book: 'Kirala',
    whyTitle: 'Kiralamanız için gereken her şey',
    why1: 'Onaylı kiralama firmaları', why1Text: 'Her firma ve araç yayına girmeden önce incelenir.',
    why2: 'Ödemeden önce net fiyat', why2Text: 'Kira, ekstralar, sigorta ve KDV tek dökümde.',
    why3: 'Kapınıza teslimat', why3Text: 'Adresinize teslim ve iade isteyin, sürücüyü takip edin.',
    why4: 'Anlaşılır sigorta planları', why4Text: 'Teminat, muafiyet ve istisnalar rezervasyondan önce görünür.',
    why5: 'Hesabınızdan uzatın', why5Text: 'Araç müsaitse rezervasyonunuzu tek dokunuşla uzatın.',
    why6: 'Takip eden destek', why6Text: 'Rezervasyonunuza bağlı destek talepleri, kapanana kadar.',
    citiesTitle: 'Size en yakın şehirden teslim alın', cityCta: 'Araçları gör',
    appTitle: 'Rivaro Rent cebinizde', appText: 'Uygulamadan rezervasyon yapın, uzatın, teslimatı takip edin ve belgelerinizi yükleyin — her güncellemede anında bildirim.', appSoon: 'Yakında',
    storiesTitle: 'Direksiyon arkasından hikâyeler', storiesAll: 'Tüm yazılar'
  },
  results: {
    title: 'Müsait araçlar', count: '{n} araç', none: 'Uygun araç bulunamadı', noneHint: 'Tarihleri genişletin veya filtreleri azaltın.',
    filters: 'Filtreler', clear: 'Filtreleri temizle', brand: 'Marka', category: 'Kategori', minSeats: 'En az koltuk', price: 'Günlük fiyat',
    min: 'En az', max: 'En çok', airport: 'Havalimanından teslim', featured: 'Yalnızca öne çıkanlar', sort: 'Sırala',
    sortDefault: 'En uygun', sortPriceAsc: 'En düşük fiyat', sortPriceDesc: 'En yüksek fiyat', sortRating: 'En yüksek puan', sortNewest: 'En yeni',
    total: 'Toplam', forDuration: '{d} için', showFilters: 'Filtreler', apply: 'Uygula'
  },
  duration: { days: '{n} gün', hours: '{n} saat', and: ', ' },
  vehicle: {
    notFound: 'Bu araç mevcut değil veya artık müsait değil', overview: 'Genel bakış', specs: 'Özellikler', features: 'Donanım',
    branch: 'Şube ve teslim', hours: 'Çalışma saatleri', closed: 'Kapalı', policies: 'Koşullar ve politikalar', reviews: 'Değerlendirmeler',
    noReviews: 'Henüz değerlendirme yok', companyReply: 'Firma yanıtı',
    driverAge: 'En düşük sürücü yaşı: {n}', licenseYears: 'En az {n} yıllık ehliyet', licenseRequired: 'Geçerli sürücü belgesi gerekir',
    noLicense: 'Ehliyet gerekmez', mileage: 'Günlük km: {n} km', mileageUnlimited: 'Sınırsız km', extraKm: 'Her ek km: {v}',
    deposit: 'İade edilen depozito', freeCancel: 'Teslimden {n} saat öncesine kadar ücretsiz iptal', lateRefund: 'Sonrasında %{n} iade edilir',
    noFreeCancel: 'Ücretsiz iptal yok', airportBranch: 'Havalimanı şubesi', delivery: '{n} km’ye kadar teslimat', instant: 'Anında onay',
    manualConfirm: 'Firma kısa sürede onaylar', minRental: 'En kısa kiralama: {v}', maxRental: 'En uzun kiralama: {n} gün',
    priceBox: 'Fiyat al', check: 'Müsaitliği kontrol et', available: 'Bu tarihlerde müsait', unavailable: 'Müsait değil',
    subtotal: 'Kira', excl: 'ekstralar ve KDV hariç', book: 'Rezervasyona devam et', loginToBook: 'Rezervasyon için giriş yapın',
    weekly: 'Haftalık', monthly: 'Aylık', daily: 'Günlük', hourly: 'Saatlik', directions: 'Yol tarifi', gallery: 'Fotoğraflar', by: 'Sunan'
  },
  auth: {
    marketingOptIn: 'Kampanya ve haberleri e-posta ile gönderin (isteğe bağlı)', agreePrefix: 'Hesap oluşturarak şunları kabul ediyorum:', and: ' ve ',
    loginTitle: 'Tekrar hoş geldiniz', loginText: 'Rezervasyonlarınızı yönetmek için giriş yapın.', email: 'E-posta', password: 'Şifre',
    submitLogin: 'Giriş yap', noAccount: 'Hesabınız yok mu?', haveAccount: 'Zaten hesabınız var mı?', registerTitle: 'Hesap oluştur',
    registerText: 'Bir dakikada rezervasyona hazırsınız.', firstName: 'Ad', lastName: 'Soyad', phone: 'Telefon (isteğe bağlı)',
    submitRegister: 'Hesap oluştur', passwordHint: 'En az 8 karakter', forgot: 'Şifrenizi mi unuttunuz?'
  },
  checkout: {
    title: 'Rezervasyonu tamamla', step1: 'Ekstralar', step2: 'Sürücü bilgileri', step3: 'Ödeme', summary: 'Rezervasyon özeti',
    changeDates: 'Tarihleri değiştir', noAddons: 'Bu araç için ekstra yok', perRental: 'tek seferlik', perDay: 'günlük',
    coupon: 'İndirim kodu', apply: 'Uygula', remove: 'Kaldır', couponApplied: 'İndirim kodu uygulandı',
    driverName: 'Sürücü adı (ehliyetteki gibi)', driverPhone: 'Sürücü telefonu', driverEmail: 'Sürücü e-postası (isteğe bağlı)', driverAge: 'Sürücü yaşı',
    notes: 'Firmaya not (isteğe bağlı)', payOnline: 'Şimdi online öde', payOnlineText: 'Kart, PayPal veya Tabby — ödeme yapılınca onaylanır.',
    payBranch: 'Şubede öde', payBranchText: 'Aracı teslim alırken ödersiniz.', rental: 'Kira', addons: 'Ekstralar', discount: 'İndirim',
    subtotal: 'KDV hariç ara toplam', vat: 'KDV %{r}', total: 'Toplam', deposit: 'Teslimde ödenen, iade edilen depozito',
    agree: 'Firmanın koşullarını ve iptal politikasını kabul ediyorum', submit: 'Rezervasyonu onayla', submitPay: 'Onayla ve öde',
    licenseNote: 'Teslimde orijinal sürücü belgenizi ve kimliğinizi getirin.', minAge: 'En düşük yaş: {n}', quoteError: 'Fiyat hesaplanamadı'
  },
  pay: {
    title: 'Ödeme', expiresIn: 'Ön rezervasyonun bitmesine', expired: 'Ödeme süresi doldu', choose: 'Ödeme yöntemi seçin',
    converted: '{v} olarak tahsil edilir', payNow: '{v} öde', redirecting: 'Güvenli ödeme sayfasına yönlendiriliyorsunuz…', none: 'Şu anda kullanılabilir ödeme yöntemi yok'
  },
  result: {
    success: 'Ödeme başarılı', pending: 'Ödeme işleniyor', failed: 'Ödeme başarısız', cancelled: 'Ödeme iptal edildi',
    view: 'Rezervasyonu gör', retry: 'Tekrar dene'
  },
  bookings: {
    addReviewPhotos: 'Fotoğraf ekle (en fazla {n})', photosChosen: '{n} fotoğraf seçildi', uploadPhotos: 'Fotoğrafları yükle',
    title: 'Rezervasyonlarım', active: 'Aktif', all: 'Tümü', none: 'Henüz rezervasyon yok', noneHint: 'İlk aracınızı bulun.',
    number: 'Rezervasyon no.', pickup: 'Teslim alma', return: 'İade', created: 'Rezervasyonunuz alındı', createdPending: 'Firmanın onayı bekleniyor — size bildireceğiz.',
    payNow: 'Ödemeyi tamamla', cancel: 'Rezervasyonu iptal et', cancelTitle: 'Bu rezervasyon iptal edilsin mi?', cancelFree: '{d} tarihine kadar ücretsiz iptal.',
    vehicleChanged: 'Şirket aracınızı değiştirdi', vehicleChangedHint: 'Fiyatınız aynı kalır. Yeni araç size uymazsa teslim alana kadar tam iadeyle iptal edebilirsiniz.',
    cancelRefund: 'Ödenen tutarın %{n}’i iade edilecek.', cancelNoRefund: 'İade yapılmaz.', cancelReason: 'Neden (isteğe bağlı)',
    cancelConfirm: 'Evet, iptal et', keep: 'Vazgeç', invoice: 'Faturayı indir', directions: 'Yol tarifi', plate: 'Plaka',
    driver: 'Sürücü', price: 'Fiyat ayrıntıları', paid: 'Ödendi', charges: 'Ek ücretler', cancellationFee: 'İptal ücreti',
    extraKm: 'Ek kilometre ({n} km)', reviewTitle: 'Yolculuğunuzu değerlendirin', overall: 'Genel', vehicleRating: 'Araç',
    serviceRating: 'Hizmet', comment: 'Yorumunuz (isteğe bağlı)', sendReview: 'Değerlendirmeyi gönder', yourReview: 'Değerlendirmeniz', timeline: 'Rezervasyon geçmişi',
    reviewThanks: 'Değerlendirmeniz için teşekkürler', cancelled: 'Rezervasyon iptal edildi'
  },
  status: ['Ödeme bekleniyor', 'Onay bekleniyor', 'Onaylandı', 'Teslim alındı', 'Tamamlandı', 'İptal edildi', 'Reddedildi', 'Süresi doldu', 'Gelmedi'],
  stage: { ready: 'Teslime hazır', disputed: 'İtirazlı' },
  paymentStatus: ['Ödenmedi', 'Ödendi', 'Kısmen iade edildi', 'İade edildi'],
  meta: {
    homeTitle: 'Rivaro Rent — BAE’de otomobil ve araç kiralama',
    homeDescription: 'Dubai, Abu Dabi ve Şarika’da güvenilir firmalardan otomobil, motosiklet ve tekne kiralayın — tek net fiyat, şubeden veya havalimanından teslim.',
    searchTitle: 'BAE’de araç kiralama',
    searchIn: '{city} {type} kiralama',
    vehicleTitle: '{city}’de {title} kirala',
    vehicleDescription: '{city}’de {company} firmasından {title} — günlük {price}. Hızlı onay ve net iptal politikası.'
  },
  account: {
    privacyTitle: 'Gizlilik ve verileriniz', marketingLabel: 'E-posta ile kampanya ve haberler', marketingHint: 'İsteğe bağlı - rezervasyon bildirimleri ve faturalar her zaman gelir.',
    exportTitle: 'Verilerinizin bir kopyası', exportText: 'Hesabınız, rezervasyonlarınız, ödemeleriniz, değerlendirmeleriniz, talepleriniz ve onaylarınızı içeren bir JSON dosyası.',
    exportButton: 'Verilerimi indir', exportReady: 'Dosyanız hazırlandı ve indirildi',
    title: 'Hesabım', profileTab: 'Profil', documentsTab: 'Sürücü belgeleri', securityTab: 'Güvenlik',
    completed: '{n} tamamlanan rezervasyon', save: 'Değişiklikleri kaydet', saved: 'Kaydedildi', dob: 'Doğum tarihi', nationality: 'Uyruk',
    chooseNationality: 'Uyruk seçin', language: 'Mesaj ve bildirim dili',
    emailUnconfirmed: 'E-postanız doğrulanmadı', emailUnconfirmedText: 'Rezervasyon onayları ve faturalar için doğrulayın.', sendCode: 'Kod gönder',
    codeSent: 'E-postanıza 6 haneli bir kod gönderdik', code: 'Kod', confirm: 'Doğrula', emailConfirmed: 'E-posta doğrulandı',
    verifyTitle: 'Sürücü doğrulama', verifyText: 'Daha hızlı teslim için ehliyetinizi ve kimliğinizi bir kez yükleyin.', verified: 'Doğrulanmış sürücü',
    license: 'Sürücü belgesi', identity: 'Emirates ID veya pasaport',
    step: { missing: 'Yüklenmedi', pending: 'İnceleniyor', approved: 'Doğrulandı', rejected: 'Reddedildi — lütfen yeniden yükleyin' },
    upload: 'Belge yükle', docType: 'Belge türü', docNumber: 'Belge numarası (isteğe bağlı)', issuingCountry: 'Veren ülke',
    issueDate: 'Veriliş tarihi', expiryDate: 'Son geçerlilik tarihi', front: 'Ön yüz', back: 'Arka yüz',
    backOptional: 'Arka yüz (isteğe bağlı)', chooseFile: 'Görsel veya PDF seçin', fileHint: 'JPG, PNG, WEBP veya PDF — en fazla 10 MB',
    uploadSubmit: 'İncelemeye gönder', uploaded: 'Yüklendi — kısa sürede inceleyeceğiz', expiresOn: '{d} tarihinde sona erer', expired: 'Süresi doldu',
    reviewNote: 'İnceleme notu', remove: 'Sil', noDocs: 'Henüz belge yüklemediniz',
    problem: { type: 'Desteklenmeyen dosya türü', size: 'Dosya 10 MB’tan büyük', expiry: 'Son geçerlilik tarihi gerekli', expired: 'Bu belgenin süresi dolmuş', back: 'Bu belge için arka yüz gerekli', issue: 'Veriliş tarihi geçmişte olmalı' },
    docTypes: ['', 'Sürücü belgesi', 'Emirates ID', 'Pasaport', 'Uluslararası ehliyet'],
    passwordTitle: 'Şifre değiştir', currentPassword: 'Mevcut şifre', newPassword: 'Yeni şifre',
    changePassword: 'Değiştir', passwordChanged: 'Değiştirildi — diğer cihazlarınızdan çıkış yapıldı', strength: ['Zayıf', 'Orta', 'İyi', 'Güçlü'],
    deleteTitle: 'Hesabı sil', deleteText: 'Hesabınız ve kişisel verileriniz kalıcı olarak silinir. Geçmiş faturalar vergi amacıyla bilgileriniz olmadan saklanır.',
    deleteConfirmLabel: 'Onaylamak için şifrenizi yazın', deleteButton: 'Hesabımı kalıcı olarak sil', deleted: 'Hesabınız silindi. Gitmenize üzüldük.'
  },
  blog: {
    title: 'Blog', kicker: 'BAE’de ulaşım rehberi', text: 'Kiralama ipuçları, gitmeye değer rotalar ve anahtarı almadan önce bilmeniz gereken her şey.',
    search: 'Makalelerde ara…', categories: 'Kategoriler', all: 'Tümü', count: '{n} makale', readMinutes: '{n} dk okuma', read: 'Makaleyi oku',
    empty: 'Henüz makale yok — yakında', noMatches: 'Eşleşen makale yok', related: 'Bunları da okuyun', share: 'Paylaş', copied: 'Bağlantı kopyalandı',
    ctaTitle: 'Yola çıkmaya hazır mısınız?', ctaText: 'Doğrulanmış firmalardan yüzlerce aracı karşılaştırın ve bir dakikada rezervasyon yapın.', ctaButton: 'Araçlara göz at'
  },
  phone: {
    title: 'Telefon numaranız doğrulanmadı', text: 'Önemli rezervasyon uyarılarını SMS ile almak için doğrulayın.', send: 'Kod gönder', confirm: 'Doğrula',
    sent: 'Size SMS ile 6 haneli bir kod gönderdik', confirmed: 'Telefon numarası doğrulandı', badge: 'Doğrulandı'
  },
  phoneAuth: {
    byPhone: 'Telefon', loginText: 'Telefon numaranızla giriş yapın veya hesap oluşturun — SMS ile kod göndeririz.', number: 'Telefon numarası',
    hint: 'BAE numaraları: 05x veya uluslararası biçim +971.', send: 'Kodu gönder', sentTo: '{phone} numarasına 6 haneli kod gönderdik — 10 dakika geçerli.',
    change: 'Numarayı değiştir', newAccount: 'Yeni numara — hesabınızı tamamlamak için adınızı yazın.', registerByPhone: 'Telefonla kayıt ol',
    lockedHint: 'Numaranız giriş yönteminizdir — değiştirmek için e-posta ekleyin.', addEmailTitle: 'E-postanızı ekleyin',
    addEmailText: 'Faturalar ve rezervasyon onayları e-postayla da gelsin.', addEmailButton: 'Ekle', sendDeleteCode: 'Numarama onay kodu gönder'
  },
  otp: {
    modes: 'Giriş yöntemi', byPassword: 'Şifre', byCode: 'E-posta kodu',
    loginText: 'E-postanıza 6 haneli bir kod göndeririz — şifre gerekmez.', sendLogin: 'Giriş kodu gönder',
    sentIfExists: '{email} kayıtlıysa bir dakika içinde kod gelecek.', sentTo: '{email} adresine 6 haneli kod gönderdik — 10 dakika geçerli.',
    resendIn: '{s} sn sonra tekrar gönder', changeEmail: 'E-postayı değiştir',
    verifyTitle: 'E-postanızı doğrulayın', verifyText: 'Son adım: kod e-postanın size ait olduğunu kanıtlar; onay ve faturaların ulaşması için ilk rezervasyondan önce gereklidir.',
    later: 'Daha sonra'
  },
  forgot: {
    title: 'Şifrenizi sıfırlayın', text: 'E-postanızı girin, 6 haneli bir kod gönderelim.', send: 'Kod gönder',
    sentText: 'E-posta kayıtlıysa bir dakika içinde ulaşır. Kodu ve yeni şifrenizi girin.', reset: 'Yeni şifreyi kaydet',
    done: 'Şifre değiştirildi — şimdi giriş yapın', resend: 'Tekrar gönder', back: 'Girişe dön'
  },
  notif: {
    title: 'Bildirimler', markAll: 'Tümünü okundu işaretle', none: 'Bildirim yok', viewAll: 'Tüm bildirimler',
    now: 'şimdi', minute: '{n} dk önce', hour: '{n} sa önce', day: '{n} gün önce'
  },
  rep: { link: 'Bildir', send: 'Bildirimi gönder', sent: 'Teşekkürler — platform ekibi inceleyecek', details: 'Ayrıntılar (isteğe bağlı, “Diğer” için zorunlu)', chooseReason: 'Bir neden seçin', explain: 'Nedeni açıklayın', reasons: ['Saldırgan içerik', 'Kişisel bilgi', 'Reklam veya alakasız', 'Kiralama deneyimi değil', 'Diğer'] },
  addr: {
    tab: 'Adresler', text: 'Kayıtlı adresleriniz, aracın teslimi veya adresinizden alınması istendiğinde hızlı seçim olarak görünür.', add: 'Adres ekle', edit: 'Düzenle',
    remove: 'Sil', confirmDelete: 'Bu adres silinsin mi?', none: 'Henüz kayıtlı adres yok', default: 'Varsayılan', label: 'Adres adı',
    presets: ['Ev', 'İş', 'Otel'], notes: 'Ek bilgiler', notesHint: 'Bina, daire, yer işareti', makeDefault: 'Varsayılan adresim yap',
    cancel: 'Vazgeç', required: 'Adres adını ve adresi doldurun', saved: 'Kayıtlı adresleriniz'
  },
  sess: {
    title: 'Cihazlar ve oturumlar', text: 'Hesabınızda şu an oturum açık cihazlar. Tanımadığınız bir cihaz varsa oturumunu sonlandırıp şifrenizi değiştirin.',
    thisDevice: 'Bu cihaz', unknown: 'Bilinmeyen cihaz', lastActive: 'Son etkinlik {d}', revoke: 'Sonlandır',
    revokeOthers: 'Diğer cihazlardan çıkış yap ({n})', confirmOthers: 'Diğer tüm cihazlardan çıkış yapılsın mı?', revoked: 'Oturum sonlandırıldı — cihaz birkaç dakika içinde çıkış yapar'
  },
  cur: { label: 'Görüntüleme para birimi', auto: 'Para birimi', original: 'Her aracın kendi para birimi', note: 'Bugünkü kurla yaklaşık dönüşüm, yalnızca göz atmak için — rezervasyon ve ödeme şirketin para biriminde yapılır.', payIn: '{c} ile ödenir' },
  loc: {
    title: 'Teslim noktaları', text: 'BAE genelindeki tüm kiralama şubeleri: havalimanları, çalışma saatleri, adrese teslim ve şu an açık olanlar.',
    airport: 'Havalimanı şubeleri', delivery: 'Adrese teslim', deliveryKm: '{n} km’ye kadar teslim', oneWay: 'Başka şubeye iade',
    count: '{n} lokasyon', openNow: 'Şu an açık', closedNow: 'Şu an kapalı', closedToday: 'Bugün tatil', closure: '{d} kapalı: {r}',
    browse: 'Şirket filosu', call: 'Ara', none: 'Eşleşen lokasyon yok'
  },
  companies: {
    title: 'Kiralama firmaları', text: 'BAE genelinde doğrulanmış firmalar — puanları, filoları ve şubeleri karşılaştırın.', search: 'Firma adıyla ara',
    sortRating: 'En yüksek puan', sortVehicles: 'En büyük filo', sortName: 'Ad', vehicles: '{n} araç', branches: '{n} şube',
    none: 'Eşleşen firma yok', since: '{y} yılından beri Rivaro Rent’te', contact: 'İletişim', call: 'Ara', whatsapp: 'WhatsApp',
    fleet: 'Filo', branchesTitle: 'Şubeler', policies: 'Firma politikaları', reviews: 'Müşteri yorumları', allVehicles: 'Tüm araçlar',
    platform: 'Rivaro Rent filosu', metaTitle: '{name} — BAE’de araç kiralama', metaDescription: '{name}: {branches} şubede {vehicles} araç, {reviews} müşteriden {rating} puan. Rivaro Rent’te online rezervasyon yapın.'
  },
  fav: {
    title: 'Favoriler', add: 'Favorilere ekle', remove: 'Favorilerden çıkar', save: 'Kaydet', saved: 'Kaydedildi', count: '{n} kayıtlı araç',
    empty: 'Henüz favori yok', emptyHint: 'Daha sonra bulmak için herhangi bir araçtaki kalbe dokunun.', browse: 'Araçlara göz at',
    priceAlert: 'Fiyat düşünce bana haber ver', alertHint: 'Herhangi bir araç için uyarıyı açın, fiyatı düşerse size bildirelim.'
  },
  dlv: {
    title: 'Teslimat ve alım', delivery: 'Aracı bana getir', collection: 'Aracı benden al',
    deliveryHint: 'Şubeye gitmek yerine araç teslim saatinde size gelir.', collectionHint: 'İade saatinde bir görevli aracı sizden alır.',
    pricingFixed: 'Her yön {fee}', pricingPerKm: '{base} + şubeden km başına {km}', radius: '{n} km’ye kadar',
    address: 'Adres', addressHint: 'Bina, sokak, bölge — görevliye yardımcı olacak her şey', mapLink: 'Harita bağlantısı veya koordinatlar',
    useMyLocation: 'Konumum', badLink: 'Bağlantıda koordinat bulunamadı — yeri Google Haritalar’da açıp tam bağlantıyı kopyalayın veya konumunuzu kullanın.',
    geoFailed: 'Konumunuz alınamadı — konum iznini verin veya bağlantı yapıştırın.', estimate: '~{km} km · {fee}',
    outOfRange: '{km} km — teslimat alanı dışında ({n} km)', check: 'Haritada kontrol et', needPin: 'Teslimatı fiyatlandırmak ve görevliyi yönlendirmek için konumu işaretleyin.',
    sameAddress: 'Teslimat adresiyle aynı', incomplete: 'Teslimat adresini ve harita konumunu tamamlayın veya seçeneği kapatın.',
    statuses: ['Planlandı', 'Yolda', 'Tamamlandı']
  },
  ins: {
    title: 'Sigorta', hint: 'Rezervasyon başına bir plan. Muafiyet, olay başına ödeyeceğiniz en yüksek tutardır.', included: 'Dahil',
    deductible: 'Olay başına muafiyet', limit: 'Teminat limiti', vehicleValue: 'Araç değerine kadar', terms: 'Teminat ve istisnalar',
    covers: 'Kapsar', excludes: 'Kapsamaz', none: 'Ek sigorta yok', noneHint: 'Firma koşullarına göre hasardan tamamen siz sorumlusunuz.', agreed: 'Kabul ettiğiniz koşullar'
  },
  sup: {
    title: 'Destek', subtitle: 'Rivaro Rent ekibi ve kiralama firmalarıyla talepleriniz — genellikle mesai saatlerinde yanıtlarız.', newTicket: 'Yeni talep',
    empty: 'Henüz talep yok', emptyHint: 'Rezervasyon, ödeme veya araçla ilgili bir sorun mu var? Talep açın, takip edelim.', faq: 'SSS',
    platform: 'Rivaro Rent Destek', category: 'Sorun türü', booking: 'İlgili rezervasyon', noBooking: 'Belirli bir rezervasyonla ilgili değil',
    toCompany: 'Talep doğrudan kiralama firmasına gider; platforma yükseltebilirsiniz.', toPlatform: 'Talep Rivaro Rent destek ekibine gider.',
    subject: 'Konu', message: 'Ayrıntılar', messageHint: 'Ne olduğunu, ne zaman olduğunu ve bizden beklentinizi yazın.',
    attach: 'Fotoğraf veya PDF ekle', attachHint: 'En fazla {n} dosya · 10 MB', removeFile: 'Eki kaldır', submit: 'Talebi gönder',
    accidentHint: 'Acil durumda önce 999 ile polisi, sonra şubeyi arayın — talep takip içindir.',
    you: 'Siz', reply: 'Yanıtınız', replyReopen: 'Yanıtınız (talebi yeniden açar)', replyHint: 'Mesajınızı yazın…', send: 'Gönder',
    resolvedHint: 'Ekip bu talebi çözüldü olarak işaretledi. Sorun sürüyorsa yeniden açmak için yanıtlayın; aksi halde 7 gün sonra otomatik kapanır.',
    closedHint: 'Bu talep kapatıldı. Yeni bir sorun için yeni talep açın.', escalated: 'Yükseltildi',
    escalate: 'Rivaro Rent’e yükselt', escalateHint: 'Firmayla çözülmedi mi? Platform ekibinden müdahale isteyin.',
    escalateConfirm: 'Bu talep Rivaro Rent’e yükseltilsin mi?', close: 'Sorun çözüldü — talebi kapat', closeConfirm: 'Talep kapatılsın mı? Sonrasında yanıt veremezsiniz.',
    statuses: ['Yanıt bekleniyor', 'Ekip yanıtladı', 'Çözüldü', 'Kapatıldı'],
    categories: ['Rezervasyon', 'Ödeme ve iade', 'Araç', 'Hesap ve doğrulama', 'Şikâyet', 'Kaza veya arıza', 'Diğer'],
    problem: { category: 'Sorun türünü seçin', subject: 'Konu en az 4 karakter olmalı', message: 'Ayrıntı ekleyin (en az 10 karakter)', tooMany: 'En fazla 3 ek', tooBig: 'Dosya 10 MB’tan büyük', type: 'Ekler görsel (JPG, PNG, WEBP) veya PDF olmalı' },
    help: 'Bu rezervasyonla ilgili yardım al'
  },
  ext: {
    title: 'Rezervasyonu uzat', intro: 'Araca daha uzun mu ihtiyacınız var? Mevcut iade: {d}.', request: 'Uzatma talep et', newReturn: 'Yeni iade zamanı',
    afterCurrent: 'Mevcut iadeden sonra bir zaman seçin', pricing: 'Fiyat hesaplanıyor…', difference: 'Uzatma için ödenecek',
    newTotal: 'Uzatma sonrası toplam {v} — süre {d}', approvalNote: 'Firma yanıt verecek; o zamana kadar araç sizin için tutulur.',
    instantNote: 'Anında uygulanır.', onlineNote: 'Fark online ödenir.', branchNote: 'Fark şubede ödenir.', note: 'Firmaya not (isteğe bağlı)',
    submit: 'Uzatma talebini onayla', pending: 'Uzatma firma onayında', awaitingPay: 'Yeni saati kesinleştirmek için farkı ödeyin',
    expiresIn: 'Kalan süre', payDiff: 'Uzatmayı öde', cancel: 'Uzatma talebini iptal et', payTitle: 'Uzatma ödemesi',
    statuses: ['Firma bekleniyor', 'Ödeme bekleniyor', 'Uygulandı', 'Reddedildi', 'İptal edildi', 'Süresi doldu']
  },
  content: {
    updated: 'Son güncelleme:', questions: 'Bu sayfa hakkında sorunuz mu var?', contactUs: 'Bize ulaşın',
    about: 'Hakkımızda', terms: 'Kullanım koşulları', privacy: 'Gizlilik politikası', rentalTerms: 'Kiralama koşulları', help: 'Yardım',
    helpTitle: 'Yardım merkezi', helpText: 'Rezervasyon, ödeme, belgeler ve teslim hakkında hızlı yanıtlar.', searchFaq: 'Sorularda ara…',
    noMatches: 'Eşleşen soru yok', stillNeedHelp: 'Yanıtınızı bulamadınız mı?', stillNeedHelpText: 'Ekibimiz bir iş günü içinde e-postayla yanıtlar.',
    contactTitle: 'Bize ulaşın', contactText: 'Rezervasyon, ödeme veya iş ortaklığı hakkında bir sorunuz mu var? Yazın, e-postayla yanıtlayalım.',
    replyTime: 'Bir iş günü içinde yanıtlarız', name: 'Ad', phone: 'Telefon (isteğe bağlı)', topic: 'Konu',
    bookingNumber: 'Rezervasyon numarası (varsa)', message: 'Mesajınız', send: 'Gönder', another: 'Yeni mesaj gönder',
    sentTitle: 'Mesajınız alındı', sentText: 'Bize ulaştığınız için teşekkürler. Kısa sürede e-postanıza yanıt vereceğiz.',
    topicGeneral: 'Genel soru', topicBooking: 'Rezervasyon', topicPayment: 'Ödeme ve iadeler', topicPartnership: 'İş ortaklığı (kiralama firmaları)', topicComplaint: 'Şikâyet',
    problems: { name: 'Adınızı girin', email: 'Geçersiz e-posta', message: 'Mesaj çok kısa (en az 10 karakter)' }
  },
  damage: {
    title: 'Hasar raporları', proposed: 'Şube tahmini', approved: 'Onaylanan ücret', final: 'Platform kararı', pendingNote: 'Herhangi bir ücretten önce firma inceler.',
    deadline: '{d} tarihine kadar itiraz edebilirsiniz', accept: 'Ücreti kabul ediyorum', object: 'İtiraz et', objectTitle: 'İtiraz nedeni', objectHint: 'ör. çizik teslimde zaten vardı (teslim fotoğrafı 2)',
    send: 'İtirazı gönder', objected: 'İtirazınız', accepted: 'Ücreti kabul ettiniz', seePhotos: 'Kontrol fotoğrafları yukarıdaki rezervasyon kaydında.', tooShort: 'Açık bir neden yazın (en az 10 karakter)',
    status: { 1: 'Firma incelemesi bekleniyor', 2: 'Onaylandı', 3: 'Reddedildi', 4: 'İtirazınız platformda', 5: 'Kesin karar' } as Record<number, string>
  },
  deposit: {
    title: 'Güvence bedeli', amount: 'Tutar', method: 'Yöntem', heldAt: 'Alındı', captured: 'Kesilen', released: 'Size iade edilen', reason: 'Kesinti nedeni', settledAt: 'Kapanış',
    pendingNote: 'Araç iade edilip kontrol edildikten sonra iade edilir. Kesinti olursa nedeni burada görünür.',
    status: { 1: 'Tutuluyor', 2: 'Tamamı iade edildi', 3: 'Kısmen kesildi, kalanı iade edildi', 4: 'Tamamı kesildi', 5: 'Muaf tutuldu' } as Record<number, string>,
    methods: { 1: 'Nakit', 2: 'Kart provizyonu', 3: 'Banka havalesi', 4: 'Muafiyet' } as Record<number, string>
  },
  footer: { rights: 'Tüm hakları saklıdır', forCompanies: 'Firmalar için: iş ortağı olun', platform: 'Platform', support: 'Destek', legal: 'Yasal', companies: 'Firmalar için' },
  notFound: { title: 'Sayfa bulunamadı', home: 'Ana sayfaya dön' },
  soon: { title: 'Yakında', text: 'Bu sayfa bir sonraki sürümde geliyor.' },
  days: ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi']
};

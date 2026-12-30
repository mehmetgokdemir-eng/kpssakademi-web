/* Google AdSense reklam yapılandırması
 * + çerez izni durumu.
 *
 * NEDEN GUARD VAR: AdSense hesabı "geçersiz trafik" gerekçesiyle kalıcı
 * kapatıldı. Aynı hataya düşmemek için reklam kodu SADECE canlı alan adında
 * ve production derlemesinde yüklenir; geliştirme (localhost) ve Vercel
 * önizleme alan adları reklam saydırmaz.
 *
 * BLOK KİMLİKLERİ: Yandex Partner panelinden her yerleşim için ayrı reklam
 * birimi oluşturup R-A-... kimliğini buraya yapıştır. Kimlik boşsa o
 * yerleşimde hiçbir şey render edilmez (boşluk da kalmaz).
 *
 * Aynı blok kimliği farklı SAYFALARDA kullanılabilir (statik SEO sayfaları
 * ayrı yüklemeler). Ancak AYNI sayfada iki kez render edilmemeli — bu yüzden
 * her yerleşimin kendi kimliğini kullanması önerilir.
 */

/* ARALIK 2026 — reklam ağı Google AdSense.
 * Geçmiş: Yandex RSYA siteyi dört kez reddetti, Ezoic Incubator'a başvuruldu,
 * 23 Aralık 2026'da AdSense hesabı yeniden açılınca ikisi de bırakıldı.
 *
 * AdSense yayıncı kimliği. AdSense panelinde sağ üstteki hesap bilgisinde
 * "Yayıncı kimliği" olarak yazar. */
export const ADSENSE_ISTEMCI = 'ca-pub-6166144150941943'

/* Reklam birimi kimlikleri (AdSense panelinde Reklamlar > Reklam birimine göre
 * bölümünden oluşturulur; her birimin "data-ad-slot" değeri 10 haneli bir
 * sayıdır). Kimlik boşsa o yerleşimde hiçbir şey render edilmez — boşluk da
 * kalmaz. Yeni birim açtıkça aşağıya yapıştırman yeterli. */
export const REKLAM_BLOKLARI = {
  anaSayfa: '8155676121', //       ana sayfa alt bölümü
  dersListesi: '8155676121', //    /dersler
  sonuc: '8155676121', //          quiz / deneme sonuç ekranı
  rehber: '8155676121', //         statik SEO sayfaları — içerik sonu (görüntülü)
  rehberYaziIci: '5929386893', //  statik SEO sayfaları — metnin ortası (yazı içi)
  rehberYaziIci2: '4383682576', // statik SEO sayfaları — metnin dörtte üçü (yazı içi)
  rehberMultiplex: '7770538446', // statik SEO sayfaları — sayfa sonu (multiplex)
  anaSayfaMultiplex: '7770538446', //    ana sayfanın en altı
  dersListesiMultiplex: '7770538446', // /dersler en alt
  sonucMultiplex: '7770538446', //       quiz / deneme sonuç ekranı, en alt
}

/* Yerleşimin reklam biçimi — AdSense'te birimin türü <ins> etiketinin
   özelliklerini belirliyor:
     'goruntulu' → data-ad-format="auto" (standart duyarlı birim)
     'yaziIci'   → data-ad-layout="in-article" + data-ad-format="fluid"
     'multiplex' → data-ad-format="autorelaxed" (ızgara içerik önerisi)
   Burada yazmayan yerleşim 'goruntulu' sayılır. */
export const REKLAM_BICIMLERI = {
  rehberYaziIci: 'yaziIci',
  rehberYaziIci2: 'yaziIci',
  rehberMultiplex: 'multiplex',
  anaSayfaMultiplex: 'multiplex',
  dersListesiMultiplex: 'multiplex',
  sonucMultiplex: 'multiplex',
}

/* NOT: rehber* yerleşimleri yalnızca statik SEO sayfalarında kullanılıyor
   (tools/seo-sayfa-uret.mjs onları buradan okuyor); diğerleri uygulama
   içindeki <Reklam> bileşeniyle basılıyor. Aynı birim farklı SAYFALARDA
   kullanılabilir — yasak olan, aynı sayfada iki kez basmak; bu yüzden uzun
   sayfalardaki ikinci yazı içi reklamı kendi birimini kullanıyor. */

/* NOT: dördü de şimdilik aynı birim ("KPSS web genel", 8155676121). Aynı
   birimi farklı SAYFALARDA kullanmak serbest; yasak olan, aynı sayfada iki
   kez basmak — bu dört yerleşim hiçbir zaman aynı sayfada buluşmuyor.
   Yerleşim bazlı rapor istenirse panelden ayrı birimler açılıp buraya tek tek
   yazılır, başka değişiklik gerekmez. */

/** Reklam kodu yalnızca canlı sitede + production'da çalışır.
 *  Ayrıca tarayıcıda "reklamsız" anahtarı varsa (adrese ?reklamsiz=1 eklenerek
 *  bırakılır, ?reklamsiz=0 ile silinir) hiçbir reklam isteği yapılmaz —
 *  yayıncının kendi cihazlarını gösterim dışında tutmak için. */
export function reklamAktif() {
  try {
    if (typeof window !== 'undefined' && window.__kaReklamsiz) return false
    return (
      import.meta.env.PROD &&
      typeof window !== 'undefined' &&
      window.location.hostname === 'kpssakademi.tr'
    )
  } catch {
    return false
  }
}

/* ── Çerez izni durumu ──────────────────────────────────────
 * AdSense kişiselleştirilmiş reklam için çerez kullanabilir; kullanıcı
 * onayını burada saklıyoruz. CerezBildirimi ve Gizlilik sayfası buna bağlı. */

const ONAY_ANAHTARI = 'ka:reklam-onayi' // 'izin' | 'kisisellestirmesiz' | null

const dinleyiciler = new Set()
let onay = oku()

function oku() {
  try {
    return localStorage.getItem(ONAY_ANAHTARI)
  } catch {
    return null
  }
}

export const onayDurumu = () => onay
export const onayVerildi = () => onay != null

export function onayAbone(fn) {
  dinleyiciler.add(fn)
  return () => dinleyiciler.delete(fn)
}

/** Google Consent Mode v2 güncellemesi (GA4 için hâlâ geçerli) */
function gtagGuncelle(izinli) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('consent', 'update', {
    ad_storage: izinli ? 'granted' : 'denied',
    ad_user_data: izinli ? 'granted' : 'denied',
    ad_personalization: izinli ? 'granted' : 'denied',
  })
}

export function onayKaydet(deger) {
  onay = deger
  try {
    localStorage.setItem(ONAY_ANAHTARI, deger)
  } catch {}
  gtagGuncelle(deger === 'izin')
  dinleyiciler.forEach((f) => f(onay))
}

export function onaySifirla() {
  onay = null
  try {
    localStorage.removeItem(ONAY_ANAHTARI)
  } catch {}
  dinleyiciler.forEach((f) => f(onay))
}

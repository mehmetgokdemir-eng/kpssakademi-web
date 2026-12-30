import { useEffect, useRef } from 'react'
import { REKLAM_BLOKLARI, REKLAM_BICIMLERI, ADSENSE_ISTEMCI, reklamAktif } from '../lib/reklam.js'
import { cx } from '../lib/utils.js'

/**
 * Tek bir Google AdSense reklam alanı.
 *
 * - Reklam yalnızca canlı alan adında + production derlemesinde yüklenir
 *   (reklamAktif). localhost ve Vercel önizleme adresleri gösterim saydırmaz;
 *   hesap bir kez "geçersiz trafik" yüzünden kapandığı için bu kural katı.
 * - İlgili yerleşimin reklam birimi kimliği boşsa hiçbir şey render edilmez.
 * - Oyun / soru çözme / sınav / kart ekranlarında KULLANILMAZ.
 *
 * AdSense mantığı: sayfadaki her <ins class="adsbygoogle"> için bir kez
 * adsbygoogle.push({}) çağrılır. İki kez çağrılırsa AdSense "already have ads
 * in this tag" hatası verir, o yüzden basildi bayrağı var.
 */
/* Biçime göre <ins> özellikleri. AdSense birimin türünü bu etiketlerden
   anlıyor; panelde oluşturulan birimin türüyle birebir aynı olmalı. */
const INS_OZELLIKLERI = {
  goruntulu: { style: { display: 'block' }, 'data-ad-format': 'auto', 'data-full-width-responsive': 'true' },
  yaziIci: { style: { display: 'block', textAlign: 'center' }, 'data-ad-layout': 'in-article', 'data-ad-format': 'fluid' },
  multiplex: { style: { display: 'block' }, 'data-ad-format': 'autorelaxed' },
}

export default function Reklam({ yer = 'anaSayfa', className }) {
  const blok = REKLAM_BLOKLARI[yer]
  const ozellik = INS_OZELLIKLERI[REKLAM_BICIMLERI[yer] || 'goruntulu']
  const aktif = reklamAktif()
  const basildi = useRef(false)

  useEffect(() => {
    if (!blok || !aktif || basildi.current) return
    basildi.current = true
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {
      /* betik yüklenmemiş ya da engellenmiş — sessizce geç */
    }
  }, [blok, aktif])

  if (!blok || !aktif) return null

  return (
    <div className={cx('ka-reklam my-4', className)} data-ka-manuel="1">
      <p className="ka-reklam-etiket mb-1 text-center text-[10px] font-semibold uppercase tracking-wider text-ink-400">
        Reklam
      </p>
      <ins className="adsbygoogle" data-ad-client={ADSENSE_ISTEMCI} data-ad-slot={blok} {...ozellik} />
    </div>
  )
}

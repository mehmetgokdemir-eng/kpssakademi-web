import { Link } from 'react-router-dom'
import { YAYINDA, IOS_YAYINDA, PLAY_ADRESI, APP_STORE_ADRESI } from './AndroidYakinda.jsx'
import { tanitimiAc } from './Onboarding.jsx'

/* Sitenin alt bilgi satırı — TÜM sayfalarda görünür.
 *
 * Önceden yalnızca ana sayfada vardı; ziyaretçi /dersler ya da /quiz
 * ekranındayken gizlilik politikasına giden görünür bir bağlantı
 * kalmıyordu. Reklam ağları (Ezoic dâhil) gizlilik politikasının her
 * sayfadan erişilebilir olmasını şart koşuyor, bu yüzden Layout'a alındı. */
export default function AltBilgi() {
  return (
    <footer className="mx-auto mt-2 flex w-full max-w-3xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 pb-28 text-[11px] text-ink-400 lg:pb-6">
      <button type="button" onClick={tanitimiAc} className="hover:text-brand-600">
        Nasıl çalışır?
      </button>
      <Link to="/hakkinda" className="hover:text-brand-600">
        Hakkında
      </Link>
      <Link to="/gizlilik" className="hover:text-brand-600">
        Gizlilik
      </Link>
      <Link to="/iletisim" className="hover:text-brand-600">
        İletişim
      </Link>
      {YAYINDA && (
        <a href={PLAY_ADRESI} target="_blank" rel="noreferrer" className="hover:text-brand-600">
          Android uygulaması
        </a>
      )}
      {IOS_YAYINDA && (
        <a href={APP_STORE_ADRESI} target="_blank" rel="noreferrer" className="hover:text-brand-600">
          iPhone uygulaması
        </a>
      )}
      <span>© {new Date().getFullYear()} KPSS Akademi</span>
    </footer>
  )
}

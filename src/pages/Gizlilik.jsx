import { Link } from 'react-router-dom'
import { Baslik } from '../components/Layout.jsx'
import { onayDurumu, onaySifirla } from '../lib/reklam.js'
import { useProgress } from '../lib/hooks.js'

export default function Gizlilik() {
  useProgress()
  const durum = onayDurumu()

  return (
    <>
      <Baslik baslik="Gizlilik Politikası" altBaslik="kpssakademi.tr" />
      <div className="card space-y-4 p-5 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
        <p className="text-xs text-ink-400">Son güncelleme: {new Date().toLocaleDateString('tr-TR')}</p>

        <section>
          <h2 className="mb-1 text-base font-bold text-ink-900 dark:text-white">Kısaca</h2>
          <p>
            Çalışma verileriniz <b>yalnızca kendi tarayıcınızda</b> saklanır. Hesap açmanız gerekmez; çözdüğünüz
            sorular, notlarınız ve deneme sonuçlarınız bize gönderilmez. Site, ücretsiz kalabilmek için
            <b>Ezoic</b> üzerinden reklam gösterebilir.
          </p>
        </section>

        <section>
          <h2 className="mb-1 text-base font-bold text-ink-900 dark:text-white">Cihazınızda saklananlar</h2>
          <p>
            Adınız, hedefleriniz, tema tercihiniz, çözüm geçmişiniz, yanlışlarınız, kayıtlı sorularınız,
            notlarınız, deneme sonuçlarınız ve oyun skorlarınız tarayıcınızın yerel depolamasında (localStorage)
            tutulur. Bu veriler cihazınızdan çıkmaz. <Link to="/ayarlar" className="font-semibold text-brand-600">Ayarlar &gt; Verilerim</Link>{' '}
            bölümünden dışa aktarabilir veya tamamen silebilirsiniz.
          </p>
        </section>

        <section>
          <h2 className="mb-1 text-base font-bold text-ink-900 dark:text-white">Reklamlar ve çerezler</h2>
          <p>
            Bu site, üçüncü taraf ilgi alanına dayalı reklamcılığın yönetimi de dâhil olmak üzere{' '}
            <b>Ezoic Inc.</b> hizmetlerini kullanır. Ezoic ve reklam ortakları, reklamları göstermek ve
            ölçmek için birinci ve üçüncü taraf çerezleriyle benzeri teknolojileri kullanabilir.
          </p>
          <p className="mt-2">
            Kişiselleştirilmiş reklam için işlenebilecek veriler: IP adresiniz, işletim sisteminiz ve
            sürümü, cihaz türünüz, dil tercihiniz, tarayıcı türünüz ve — varsa — şifrelenmiş ya da
            karma (hash) hâlindeki e-posta adresiniz. Ezoic'in reklam ortakları ayrıca benzersiz
            tanımlayıcılar, reklam kimlikleri, yaklaşık konum, kullanım, cihaz, trafik, yönlendirme ve
            etkileşim verileri toplayarak izleyici kümeleri oluşturabilir.
          </p>
          <p className="mt-2">
            <b>Çerezleri reddetmeniz reklamları kaldırmaz</b>; yalnızca reklamlar kişiselleştirilmemiş
            olarak gösterilir.
          </p>
          <p className="mt-2">
            Ayrıntılar için{' '}
            <a
              href="https://g.ezoic.net/privacy/kpssakademi.tr"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-brand-600"
            >
              bu site için Ezoic gizlilik bildirimi
            </a>
            ,{' '}
            <a href="https://www.ezoic.com/privacy-policy/" target="_blank" rel="noreferrer" className="font-semibold text-brand-600">
              Ezoic Gizlilik Politikası
            </a>{' '}
            ve{' '}
            <a href="https://www.ezoic.com/privacy-policy/advertising-partners/" target="_blank" rel="noreferrer" className="font-semibold text-brand-600">
              Ezoic reklam ortakları listesi
            </a>{' '}
            sayfalarına bakabilirsiniz.
          </p>
          {/* Ezoic'in zorunlu veri işleme bildirimini buraya basar.
              Ezoic panelinde Settings > Privacy > Privacy Policy alanına bu
              sayfanın adresi girildiğinde otomatik doldurulur. Reddedilmelerin
              en sık sebebi bu bildirimin sayfada olmamasıdır. */}
          <span id="ezoic-privacy-policy-embed" />
          <div className="mt-3 rounded-xl bg-ink-100 p-3 dark:bg-white/5">
            <p className="text-xs">
              Mevcut tercihiniz:{' '}
              <b>
                {durum === 'izin'
                  ? 'Kişiselleştirilmiş reklamlara izin verildi'
                  : durum === 'kisisellestirmesiz'
                    ? 'Kişiselleştirme kapalı'
                    : 'Henüz seçim yapılmadı'}
              </b>
            </p>
            {durum && (
              <button className="btn-ghost mt-2 !py-1.5 !text-xs" onClick={onaySifirla}>
                Tercihimi değiştir
              </button>
            )}
          </div>
        </section>

        <section>
          <h2 className="mb-1 text-base font-bold text-ink-900 dark:text-white">Sunucu kayıtları</h2>
          <p>
            Siteyi barındıran sunucu, standart erişim kayıtları (IP adresi, tarayıcı bilgisi, istek zamanı)
            tutabilir. Bu kayıtlar güvenlik ve hata ayıklama amacıyla kullanılır.
          </p>
        </section>

        <section>
          <h2 className="mb-1 text-base font-bold text-ink-900 dark:text-white">Diğer üçüncü taraflar</h2>
          <p>
            Yazı tipleri Google Fonts üzerinden yüklenir; bu istek sırasında IP adresiniz Google'a iletilir.
            Coğrafya oyunlarındaki "Vikipedi'de oku" bağlantıları Vikipedi'ye yönlendirir.
          </p>
        </section>

        <section>
          <h2 className="mb-1 text-base font-bold text-ink-900 dark:text-white">Çocukların gizliliği</h2>
          <p>Hizmet, sınav hazırlığı yapan yetişkinlere yöneliktir ve çocuklardan bilerek kişisel veri toplamaz.</p>
        </section>

        <section>
          <h2 className="mb-1 text-base font-bold text-ink-900 dark:text-white">Haklarınız ve iletişim</h2>
          <p>
            Verileriniz cihazınızda olduğu için silme ve dışa aktarma işlemlerini doğrudan Ayarlar sayfasından
            yapabilirsiniz. KVKK kapsamındaki talepleriniz ve diğer sorularınız için{' '}
            <Link to="/iletisim" className="font-semibold text-brand-600">
              iletişim sayfamıza
            </Link>{' '}
            bakabilirsiniz.
          </p>
        </section>
      </div>
      <div className="card mt-3 p-4">
        <p className="text-sm font-bold">Ziyaret istatistikleri</p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-ink-500 dark:text-ink-400">
          Sitenin hangi sayfalarının ne kadar görüntülendiğini görmek için Vercel Web Analytics
          kullanılıyor. Bu araç <b>çerez kullanmaz</b>, IP adresini saklamaz ve ziyaretçileri kişisel
          olarak tanımlamaz; yalnızca sayfa görüntüleme sayısı, cihaz türü ve ülke düzeyinde toplu veri
          üretir. Bu nedenle çerez iznine bağlı değildir.
        </p>
      </div>
    </>
  )
}

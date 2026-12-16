import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  ExternalLink,
  Info,
  Megaphone,
} from "lucide-react";
import {
  donemKadro,
  duyuru,
  duyuruEbe,
  kaynakBilgileri,
  meta,
} from "@/lib/data";
import { puanStr, sayi, tarihStr } from "@/lib/format";
import { ILETISIM_EPOSTA, SITE_URL } from "@/lib/site";
import AltSayfaBasligi from "@/components/AltSayfaBasligi";

const BRANS_RENK = [
  "bg-slate-800",
  "bg-sky-600",
  "bg-teal-600",
  "bg-slate-500",
  "bg-slate-300",
];

export function generateStaticParams() {
  return [{ slug: duyuru.slug }];
}

export async function generateMetadata(
  props: PageProps<"/duyuru/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  if (slug !== duyuru.slug) {
    return { title: "Duyuru bulunamadı — Ebelik Tercih Atlası" };
  }
  const baslik = `2026 Ebe Alımı: ${sayi(duyuruEbe.sayi)} Sözleşmeli Ebe — Sağlık Bakanlığı 38.000 Personel Duyurusu`;
  const aciklama = `Sağlık Bakanlığı 16 Aralık 2026'da 38.000 personel alımını duyurdu: ${sayi(
    duyuru.sozlesmeliToplam
  )} sözleşmeli personel içinde ${sayi(
    duyuruEbe.sayi
  )} ebe. İl bazlı kadro dağılımı, tercih kılavuzu ve tarihler henüz yayımlanmadı.`;
  return {
    title: `${baslik} — Ebelik Tercih Atlası`,
    description: aciklama,
    alternates: { canonical: `/duyuru/${duyuru.slug}` },
    openGraph: {
      type: "article",
      title: baslik,
      description: aciklama,
      url: `/duyuru/${duyuru.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: baslik,
      description: aciklama,
    },
  };
}

export default async function DuyuruSayfasi(
  props: PageProps<"/duyuru/[slug]">
) {
  const { slug } = await props.params;
  if (slug !== duyuru.slug) notFound();

  const sayfaUrl = `${SITE_URL}/duyuru/${duyuru.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${duyuru.baslik} — ${sayi(duyuruEbe.sayi)} sözleşmeli ebe`,
    description: duyuru.ozet,
    url: sayfaUrl,
    inLanguage: "tr",
    datePublished: duyuru.yayinTarihi,
    dateModified: duyuru.yayinTarihi,
    isPartOf: {
      "@type": "WebSite",
      name: "Ebelik Tercih Atlası",
      url: SITE_URL,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Harita",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "2026 alımı",
          item: sayfaUrl,
        },
      ],
    },
  };

  return (
    <div className="min-h-dvh bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AltSayfaBasligi bolum="2026 alımı" />

      <main className="mx-auto w-full max-w-4xl px-4 py-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-800">
            <Megaphone className="h-3.5 w-3.5" />
            Resmî duyuru · {tarihStr(duyuru.yayinTarihi)}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
            <Clock className="h-3.5 w-3.5" />
            Kılavuz ve il dağılımı henüz yayımlanmadı
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          {duyuru.baslik}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700">
          {duyuru.ozet}{" "}
          <a
            href={duyuru.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-sky-800 underline underline-offset-2 hover:text-sky-900"
          >
            Resmî duyuruyu okuyun ↗
          </a>
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-sky-300 bg-sky-50 p-4 shadow-sm">
            <div className="text-sm font-medium text-sky-800">
              Sözleşmeli ebe
            </div>
            <div className="mt-1 text-3xl font-bold tabular-nums text-sky-950">
              {sayi(duyuruEbe.sayi)}
            </div>
            <div className="mt-1 text-xs text-sky-800/80">
              KPSS puanı esas alınacak · {sayi(duyuru.sozlesmeliToplam)}{" "}
              sözleşmeli personel içinde
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-500">
              Sözleşmeli personel
            </div>
            <div className="mt-1 text-3xl font-bold tabular-nums text-slate-950">
              {sayi(duyuru.sozlesmeliToplam)}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              KPSS puanı esas alınarak
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-500">
              Sürekli işçi
            </div>
            <div className="mt-1 text-3xl font-bold tabular-nums text-slate-950">
              {sayi(duyuru.surekliIsci)}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              İŞKUR üzerinden başvuru
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-sm font-medium text-slate-500">
              Genel toplam
            </div>
            <div className="mt-1 text-3xl font-bold tabular-nums text-slate-950">
              {sayi(duyuru.toplam)}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {sayi(duyuru.sozlesmeliToplam)} sözleşmeli +{" "}
              {sayi(duyuru.surekliIsci)} sürekli işçi
            </div>
          </div>
        </div>

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Sözleşmeli personel branş dağılımı (
            {sayi(duyuru.sozlesmeliToplam)})
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            {duyuru.kurum}, {tarihStr(duyuru.yayinTarihi)}. Ebe kontenjanı
            yalnızca branş toplamıdır; il, ilçe ve hastane kırılımı duyuruda yer
            almıyor.
          </p>

          <div
            className="mt-4 flex h-3 overflow-hidden rounded-full bg-slate-100"
            aria-hidden="true"
          >
            {duyuru.branslar.map((b, i) => (
              <div
                key={b.ad}
                className={BRANS_RENK[i % BRANS_RENK.length]}
                style={{
                  width: `${(b.sayi / duyuru.sozlesmeliToplam) * 100}%`,
                }}
              />
            ))}
          </div>

          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left">
                  <th
                    scope="col"
                    className="px-3 py-2 font-medium text-slate-500"
                  >
                    Branş
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-2 text-right font-medium text-slate-500"
                  >
                    Kişi
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-2 text-right font-medium text-slate-500"
                  >
                    Pay
                  </th>
                </tr>
              </thead>
              <tbody>
                {duyuru.branslar.map((b, i) => (
                  <tr
                    key={b.ad}
                    className={`border-b border-slate-100 last:border-0 ${
                      b.vurgu ? "bg-sky-50" : ""
                    }`}
                  >
                    <td className="px-3 py-2.5 font-medium text-slate-800">
                      <span
                        className={`mr-2 inline-block h-2.5 w-2.5 rounded-full ${
                          BRANS_RENK[i % BRANS_RENK.length]
                        }`}
                        aria-hidden="true"
                      />
                      {b.ad}
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-slate-900">
                      <b>{sayi(b.sayi)}</b>
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-slate-500">
                      %{puanStr((b.sayi / duyuru.sozlesmeliToplam) * 100)}
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-slate-200 bg-slate-50 font-semibold">
                  <td className="px-3 py-2.5 text-slate-900">
                    Sözleşmeli toplam
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-slate-900">
                    {sayi(duyuru.sozlesmeliToplam)}
                  </td>
                  <td className="px-3 py-2.5 text-right tabular-nums text-slate-500">
                    %100
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Bunun dışında İŞKUR üzerinden {sayi(duyuru.surekliIsci)} sürekli işçi
            alımı yapılacak; genel toplam {sayi(duyuru.toplam)}. Duyuru, yeni
            hizmete açılan ve açılacak hizmet birimlerinde çalıştırılmak üzere
            planlandı.
          </p>
        </section>

        <div className="mt-6 grid gap-3 lg:grid-cols-2">
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">
              Süreç nasıl işleyecek?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {duyuru.surec}
            </p>
          </section>

          <section className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <h2 className="flex items-center gap-2 text-lg font-bold text-amber-900">
              <Info className="h-4 w-4" />
              Henüz açıklanmayanlar
            </h2>
            <ul className="mt-2 space-y-1.5 text-sm text-amber-900">
              {duyuru.beklenenler.map((b) => (
                <li key={b} className="flex gap-2">
                  <span aria-hidden="true">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs leading-relaxed text-amber-800">
              Bu bilgiler resmî duyuruda yer almıyor; internette dolaşan il
              dağılımı tabloları kılavuz yayımlanmadan doğrulanamaz.
            </p>
          </section>
        </div>

        <section className="mt-6">
          <h2 className="text-lg font-bold text-slate-900">Zaman çizelgesi</h2>
          <ol className="mt-3 space-y-2">
            {duyuru.zamanCizelgesi.map((olay) => (
              <li
                key={olay.tarih}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-sky-800">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {tarihStr(olay.tarih)}
                </div>
                <h3 className="mt-1 font-semibold text-slate-900">
                  {olay.baslik}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {olay.aciklama}{" "}
                  <a
                    href={olay.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-sky-800 underline underline-offset-2 hover:text-sky-900"
                  >
                    Kaynak ↗
                  </a>
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Geçmiş dönemlerle karşılaştırma
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Atlastaki il bazlı veriler {meta.donemler.join(", ")} dönemlerini
            kapsar. 2026 için il bazlı taban puan ve kontenjan henüz
            yayımlanmadı.
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {meta.donemler.map((d) => (
              <li
                key={d}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3"
              >
                <div className="text-xs font-medium text-slate-500">
                  {d} dönemi
                </div>
                <div className="mt-0.5 text-xl font-bold tabular-nums text-slate-900">
                  {sayi(donemKadro(d))}
                </div>
                <div className="text-xs text-slate-500">ebe kadrosu</div>
              </li>
            ))}
            <li className="rounded-lg border border-sky-300 bg-sky-50 p-3">
              <div className="text-xs font-medium text-sky-800">
                2026 duyurusu
              </div>
              <div className="mt-0.5 text-xl font-bold tabular-nums text-sky-950">
                {sayi(duyuruEbe.sayi)}
              </div>
              <div className="text-xs text-sky-800/80">
                sözleşmeli ebe · branş toplamı
              </div>
            </li>
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            2026 duyurusundaki {sayi(duyuruEbe.sayi)} ebe kontenjanı, il bazlı
            dağılım ve taban puan içermez; kesin sayı ve iller ÖSYM tercih
            kılavuzuyla netleşecektir.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-800"
          >
            Haritada taban puanlara bak
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        <section className="mt-6">
          <h2 className="text-lg font-bold text-slate-900">
            Resmî kaynaklar
          </h2>
          <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {duyuru.kaynaklar.map((k) => (
              <li key={k.url}>
                <a
                  href={k.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 px-3.5 py-3 transition hover:bg-sky-50/40"
                >
                  <span className="text-sm font-medium text-slate-800">
                    {k.baslik}
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 text-xs text-slate-400">
                    {k.tarih}
                    <ExternalLink className="h-3.5 w-3.5 text-sky-700" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm leading-relaxed text-amber-900">
            {kaynakBilgileri.uyari} Bu sayfa yalnızca resmî duyurudaki
            bilgileri özetler; resmî ilan veya tercih kılavuzu yerine geçmez.
          </p>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center gap-x-2 gap-y-1 px-4 text-xs text-slate-500">
          <span>
            Ebelik Tercih Atlası — KPSS lisans (P3) ebelik atamaları için
            bağımsız bilgilendirme aracı.
          </span>
          <span className="flex flex-wrap items-center gap-x-2">
            <Link
              href="/"
              className="font-medium text-sky-800 underline underline-offset-2 hover:text-sky-900"
            >
              Harita
            </Link>
            ·{" "}
            <Link
              href="/gizlilik"
              className="font-medium text-sky-800 underline underline-offset-2 hover:text-sky-900"
            >
              Gizlilik
            </Link>{" "}
            ·{" "}
            <a
              href={`mailto:${ILETISIM_EPOSTA}`}
              className="font-medium text-sky-800 underline underline-offset-2 hover:text-sky-900"
            >
              İletişim
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
}

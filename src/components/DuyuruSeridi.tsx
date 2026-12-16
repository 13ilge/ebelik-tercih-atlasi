"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Megaphone, X } from "lucide-react";
import { duyuru, duyuruEbe } from "@/lib/data";
import { sayi } from "@/lib/format";

const KAPALI_ANAHTARI = "ebelik-duyuru-2026-38bin-kapali";
const DEGISIM_OLAYI = "ebelik-duyuru-seridi-degisti";

let bellekKapali = false;

function kapaliOku(): boolean {
  try {
    return bellekKapali || window.localStorage.getItem(KAPALI_ANAHTARI) === "1";
  } catch {
    return bellekKapali;
  }
}

function aboneOl(cb: () => void) {
  window.addEventListener(DEGISIM_OLAYI, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(DEGISIM_OLAYI, cb);
    window.removeEventListener("storage", cb);
  };
}

function sunucudaKapali(): boolean {
  return false;
}

export default function DuyuruSeridi() {
  const kapali = useSyncExternalStore(aboneOl, kapaliOku, sunucudaKapali);

  if (kapali) return null;

  const kapat = () => {
    bellekKapali = true;
    try {
      window.localStorage.setItem(KAPALI_ANAHTARI, "1");
    } catch {
      /* depolama kapalıysa şerit bu oturumda gizli kalır */
    }
    window.dispatchEvent(new Event(DEGISIM_OLAYI));
  };

  return (
    <div className="shrink-0 border-b border-sky-200 bg-sky-50 px-3 py-1.5 text-sky-950 sm:px-4">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-2 text-[0.65rem] sm:text-sm">
        <Megaphone
          className="h-4 w-4 shrink-0 text-sky-700 max-sm:hidden"
          aria-hidden="true"
        />
        <p className="min-w-0 flex-1 leading-snug">
          <span className="font-semibold">16 Aralık 2026 · </span>
          <span className="hidden sm:inline">
            Sağlık Bakanlığı 38.000 personel alımını duyurdu:{" "}
          </span>
          <span className="font-semibold">
            {sayi(duyuruEbe.sayi)} sözleşmeli ebe
          </span>
          <span className="hidden sm:inline">
            , {sayi(duyuru.sozlesmeliToplam)} sözleşmeli personel içinde
          </span>
          <span className="max-sm:hidden">
            . İl dağılımı ve kılavuz henüz yayımlanmadı.
          </span>
          <span className="sm:hidden"> duyuruldu; kılavuz henüz yok.</span>
        </p>
        <Link
          href={`/duyuru/${duyuru.slug}`}
          className="shrink-0 rounded-md bg-sky-700 px-2 py-1 text-[0.65rem] font-semibold text-white transition hover:bg-sky-800 sm:px-2.5 sm:text-xs"
        >
          Ayrıntılar
        </Link>
        <button
          type="button"
          onClick={kapat}
          aria-label="Duyuru şeridini kapat"
          className="shrink-0 rounded-md p-1 text-sky-700/70 transition hover:bg-sky-100 hover:text-sky-900"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

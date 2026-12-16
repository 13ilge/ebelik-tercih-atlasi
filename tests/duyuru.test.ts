import { describe, expect, it } from "vitest";
import { duyuru, duyuruEbe } from "@/lib/data";

describe("2026 personel alımı duyurusu", () => {
  it("branş toplamları resmî duyuruyla tutarlı", () => {
    const toplam = duyuru.branslar.reduce((s, b) => s + b.sayi, 0);
    expect(toplam).toBe(duyuru.sozlesmeliToplam);
    expect(toplam).toBe(29061);
    expect(duyuru.surekliIsci).toBe(8939);
    expect(duyuru.sozlesmeliToplam + duyuru.surekliIsci).toBe(duyuru.toplam);
    expect(duyuru.toplam).toBe(38000);
  });

  it("ebe kontenjanı 3.246 ve vurgulu branş ebe", () => {
    expect(duyuruEbe.ad).toBe("Ebe");
    expect(duyuruEbe.sayi).toBe(3246);
  });

  it("resmî kaynak adresi ve duyuru tarihi geçerli", () => {
    expect(duyuru.url).toMatch(/^https:\/\/yhgm\.saglik\.gov\.tr\//);
    expect(duyuru.yayinTarihi).toBe("2026-12-16");
    expect(duyuru.kaynaklar.length).toBeGreaterThan(0);
    for (const k of duyuru.kaynaklar) {
      expect(k.url).toMatch(/^https?:\/\//);
    }
  });
});

<div align="center">

<img src="./assets/logo.svg" alt="web-craft logo" width="52" height="52" />

# web-craft

**Antigravity, Claude Code, Cursor ve Codex için bağımsız tasarım mühendisliği skill'i — 15+15 mimari seçenek, commit'e sabitlenmiş dış referanslar, 139 kaynak ve test edilmiş statik tarayıcı.**

<p>
  <a href="https://github.com/thommybabaprs/web-craft/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/thommybabaprs/web-craft/validate.yml?branch=main&style=flat-square&label=CI&labelColor=0B0B0D&color=22C55E" alt="CI Durumu" /></a>
  <a href="https://www.npmjs.com/package/web-craft-skill"><img src="https://img.shields.io/npm/v/web-craft-skill?style=flat-square&label=npm&labelColor=0B0B0D&color=CB3837" alt="npm version" /></a>
  <a href="https://thommybabaprs.github.io/web-craft/"><img src="https://img.shields.io/badge/canl%C4%B1%20site-GitHub%20Pages-E4522E?style=flat-square&labelColor=0B0B0D" alt="Canlı Site" /></a>
  <a href="https://github.com/thommybabaprs/web-craft/releases"><img src="https://img.shields.io/badge/s%C3%BCr%C3%BCm-v2.0.0-F4F4F2?style=flat-square&labelColor=0B0B0D" alt="v2.0.0" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-16161A?style=flat-square&labelColor=0B0B0D" alt="MIT License" /></a>
</p>

**[Canlı Site](https://thommybabaprs.github.io/web-craft/)** · [SKILL.md](./skills/web-craft/SKILL.md) · [30 Mimari Seçenek](./skills/web-craft/references/architecture-options.md) · [English](./README.md) · [Katkı](./CONTRIBUTING.md)

<br />

<a href="https://kuzvio.vercel.app/">
  <img src="./assets/showcase-kuzvio.jpg" alt="Kuzvio — web-craft ile yapılan gerçek site" width="100%" />
</a>

<sub><code>web-craft</code> ile yapıldı — <a href="https://kuzvio.vercel.app/">kuzvio.vercel.app</a>. Tekrarlanabilir A/B testi yöntemi için: <a href="./skills/web-craft/examples/benchmark-protocol.md">benchmark-protocol.md</a>.</sub>

</div>

---

## Kurulum (hafif ve güvenli)

Skill dosyaları `skills/web-craft/` klasörüne taşındı; böylece `npx skills add` site dosyalarını ve ekran görüntülerini indirmez.

```bash
npx skills add thommybabaprs/web-craft --skill web-craft
```

Kurulum betikleri mevcut klasörü **sormadan silmez**: zaman damgalı yedek alır ve yalnızca skill'e ait dosyaları (`SKILL.md`, `references/`, `scripts/`, `examples/`) günceller.

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.ps1 | iex
```

**macOS / Linux (Bash):**

```bash
curl -fsSL https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.sh | bash
```

---

## v2.0.0 değişiklikleri

- **15+15 mimari seçeneği:** Yeni tasarıma başlamadan önce **1. Grup (15 farklı mimari)** sunulur; hiçbiri beğenilmezse tamamen yeni **2. Grup (16–30)** çıkarılır ([architecture-options.md](./skills/web-craft/references/architecture-options.md)).
- **Tek birleşik `SKILL.md`:** `MANDATORY.md` birleştirildi; çelişen sayılar düzeltildi (**3–5 gerçek görsel referans**, **7 adım**, **139 kaynak**).
- **Commit'e sabitlenmiş dış repolar:** 14 dış kaynağın gerçek 40 karakterlik SHA ve doğrulanmış `skills/<ad>/...` yolları salt-okunur olarak [upstream-source-map.md](./skills/web-craft/references/upstream-source-map.md) içinde sabitlendi.
- **Güçlendirilmiş `slop-lint` + testler:** Yorum temizleme, çok satırlı `<div onClick>` / `<input>` ayrıştırma, CSS `outline: none` ve hex mor gradyan kontrolü (`SLOP-03`), olmayan klasörde çıkış kodu `1`, ortak `scan-core.mjs` motoru ve 9 `node:test` testi.
- **Yanlış `PASS` iddiası düzeltildi:** `npm run lint:self` ve CI yalnızca `site/src --strict` tarar (derlenmiş `docs/` çıktısını değil).
- **Site kendi kuralına uyuyor:** İndigo glow, yoğun glassmorphism ve gradyan başlık kaldırıldı; erişilebilir mobil menü çekmecesi ve canlı hesaplanan örnek lint sayıları eklendi.

---

## `slop-lint` ve testler

```bash
node ./skills/web-craft/scripts/slop-lint.mjs src --strict
npx --package web-craft-skill slop-lint src
npm run check
npm run lint:self
```

---

## 139 seçili kaynak

Canlı panelden arama ve filtreleme için: [thommybabaprs.github.io/web-craft/#catalog](https://thommybabaprs.github.io/web-craft/#catalog).

| Kategori | Sayı | Dosya |
|---|---:|---|
| UI bileşen, primitif, grafik ve temel araçlar | 40 | [ui-stack-catalog.md](./skills/web-craft/references/ui-stack-catalog.md) |
| AI tasarım skill'leri ve anti-slop repoları | 21 | [ui-stack-catalog.md](./skills/web-craft/references/ui-stack-catalog.md) |
| Estetik stiller ve `DESIGN.md` merkezleri | 11 | [aesthetic-styles.md](./skills/web-craft/references/aesthetic-styles.md) |
| Hareket, smooth scroll, 2D/3D, video ve shader araçları | 27 | [motion-and-3d.md](./skills/web-craft/references/motion-and-3d.md) |
| İlham, gerçek dünya akışları ve kürasyon | 15 | [inspiration-and-assets.md](./skills/web-craft/references/inspiration-and-assets.md) |
| Bölüm kalıpları, font, ikon, renk sistemleri ve CSS üreteçleri | 25 | [inspiration-and-assets.md](./skills/web-craft/references/inspiration-and-assets.md) |

## Lisans

[MIT](./LICENSE).

<div align="center">

<img src="./assets/logo.svg" alt="web-craft logo" width="52" height="52" />

# web-craft

**Tek bir skill çağrısıyla jenerik AI şablonlarından uzak web siteleri, SaaS panelleri, AI ajan arayüzleri ve landing page'ler üretmek için modüler tasarım mühendisliği skill'i.**

<p>
  <a href="https://github.com/thommybabaprs/web-craft/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/thommybabaprs/web-craft/validate.yml?branch=main&style=flat-square&label=CI&labelColor=0A0A0C&color=22C55E" alt="CI Durumu" /></a>
  <a href="https://www.npmjs.com/package/web-craft-skill"><img src="https://img.shields.io/npm/v/web-craft-skill?style=flat-square&label=npm&labelColor=0A0A0C&color=CB3837" alt="npm version" /></a>
  <a href="https://thommybabaprs.github.io/web-craft/"><img src="https://img.shields.io/badge/canl%C4%B1%20site-GitHub%20Pages-FF4D1A?style=flat-square&labelColor=0A0A0C" alt="Canlı Site" /></a>
  <a href="https://github.com/thommybabaprs/web-craft/releases"><img src="https://img.shields.io/badge/s%C3%BCr%C3%BCm-v1.6.0-F4F4F0?style=flat-square&labelColor=0A0A0C" alt="v1.6.0" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-111115?style=flat-square&labelColor=0A0A0C" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/kaynak-139%20se%C3%A7ili-111115?style=flat-square&labelColor=0A0A0C" alt="139 seçili kaynak" />
  <img src="https://img.shields.io/badge/slop--lint-PASS-22C55E?style=flat-square&labelColor=0A0A0C" alt="slop-lint pass" />
</p>

**[Canlı Site](https://thommybabaprs.github.io/web-craft/)** · [MANDATORY.md](./MANDATORY.md) · [SKILL.md](./SKILL.md) · [English](./README.md) · [Örnek Sözleşme](./examples/design-contract.md) · [Katkı](./CONTRIBUTING.md)

<br />

<a href="https://kuzvio.vercel.app/">
  <img src="./assets/showcase-kuzvio.jpg" alt="Kuzvio — web-craft ile yapılan gerçek site" width="100%" />
</a>

<sub><code>web-craft</code> ile yapıldı — <a href="https://kuzvio.vercel.app/">kuzvio.vercel.app</a></sub>

</div>

---

## Canlı site ve gerçek ekran görüntüleri

Aşağıdaki görsellerin tamamı bu reponun kendi [GitHub Pages sitesinden](https://thommybabaprs.github.io/web-craft/) doğrudan Chrome ile alınmış gerçek ekran görüntüleridir (`node scripts/slop-lint.mjs docs --strict` → **PASS, 0 hata / 0 uyarı**).

<p align="center">
  <a href="https://thommybabaprs.github.io/web-craft/">
    <img src="./assets/preview-hero.png" alt="web-craft canlı site hero ekran görüntüsü" width="100%" />
  </a>
</p>

---

## Varsayılan çıktı vs. `web-craft`

<p align="center">
  <img src="./assets/preview-compare.png" alt="Gerçek tarayıcıda render edilen Before/After karşılaştırması" width="100%" />
</p>

---

## 6 adımlı çalışma akışı

<p align="center">
  <img src="./assets/preview-pipeline.png" alt="web-craft 6 adımlı çalışma akışı" width="100%" />
</p>

---

## Tek komutla kurulum (klonlamadan)

### skills CLI

```bash
npx skills add thommybabaprs/web-craft
```

### Windows (PowerShell)

```powershell
irm https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.ps1 | iex
```

### macOS / Linux (Bash)

```bash
curl -fsSL https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.sh | bash
```

Diğer agent hedefleri (`antigravity`, `claude`, `cursor`, `codex`, `project`):

```bash
curl -fsSL https://raw.githubusercontent.com/thommybabaprs/web-craft/main/install.sh | bash -s -- --target claude
```

---

## Canlı `slop-lint` tarayıcısı

<p align="center">
  <img src="./assets/preview-playground.png" alt="Canlı slop-lint test alanı" width="100%" />
</p>

```bash
node ./scripts/slop-lint.mjs src
node ./scripts/slop-lint.mjs src --strict

# Veya klonlamadan npm üzerinden çalıştır
npx --package web-craft-skill slop-lint src
```

Canlı denemek için: [thommybabaprs.github.io/web-craft/#playground](https://thommybabaprs.github.io/web-craft/#playground).

---

## 139 seçili kaynak

Arama, kategori, ücretsiz/ücretli ve MCP filtreleriyle canlı incelemek için: [thommybabaprs.github.io/web-craft/#catalog](https://thommybabaprs.github.io/web-craft/#catalog).

| Kategori | Sayı | Dosya |
|---|---:|---|
| UI bileşen, primitif, grafik ve temel araçlar | 40 | [references/ui-stack-catalog.md](./references/ui-stack-catalog.md) |
| AI tasarım skill'leri ve anti-slop repoları | 21 | [references/ui-stack-catalog.md](./references/ui-stack-catalog.md) |
| Estetik stiller (`glassmorphism`, `claymorphism`, `neobrutalism` vb.) ve `DESIGN.md` merkezleri | 11 | [references/aesthetic-styles.md](./references/aesthetic-styles.md) |
| Hareket, smooth scroll, 2D/3D, video ve shader araçları | 27 | [references/motion-and-3d.md](./references/motion-and-3d.md) |
| İlham, gerçek dünya akışları ve kürasyon | 15 | [references/inspiration-and-assets.md](./references/inspiration-and-assets.md) |
| Bölüm kalıpları, font, ikon, renk sistemleri ve CSS üreteçleri | 25 | [references/inspiration-and-assets.md](./references/inspiration-and-assets.md) |

## Lisans

[MIT](./LICENSE). Ücretli veya kapalı kaynak araçlar repo içine kopyalanmamıştır.

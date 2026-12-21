<div align="center">

<img src="./assets/banner.jpg" alt="web-craft banner" width="100%" />

<br />

# web-craft

**Tek bir skill çağrısıyla jenerik AI şablonlarından uzak web siteleri, SaaS panelleri, AI ajan arayüzleri ve landing page'ler üretmek için modüler tasarım mühendisliği skill'i.**

<p>
  <a href="https://github.com/thommybabaprs/web-craft/releases"><img src="https://img.shields.io/badge/s%C3%BCr%C3%BCm-v1.1.0-FF4D1A?style=flat-square&labelColor=0A0A0C" alt="v1.1.0" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-111115?style=flat-square&labelColor=0A0A0C" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/kaynak-91%20se%C3%A7ili-F4F4F0?style=flat-square&labelColor=0A0A0C" alt="91 seçili kaynak" />
  <img src="https://img.shields.io/badge/slop--lint-ba%C4%9F%C4%B1ml%C4%B1l%C4%B1ks%C4%B1z-22C55E?style=flat-square&labelColor=0A0A0C" alt="Bağımlılıksız linter" />
  <img src="https://img.shields.io/badge/destek-Antigravity%20%7C%20Claude%20%7C%20Cursor%20%7C%20Codex-111115?style=flat-square&labelColor=0A0A0C" alt="Desteklenen araçlar" />
</p>

[English](./README.md) · [Türkçe](./README.tr.md) · [SKILL.md](./SKILL.md) · [Örnek Sözleşme](./examples/design-contract.md) · [Katkı](./CONTRIBUTING.md)

</div>

---

## Öncesi ve sonrası

Yönlendirilmeyen kodlama agent'ları hep aynı şablona düşer: mor gradyan, tepede gereksiz rozet, gradyan başlık, `01 //` numaraları ve 3 eşit kart. `web-craft` bunu domain odaklı yön, eş merkezli geometri, ölçülü aksan ve otomatik denetim betiğiyle değiştirir.

<p align="center">
  <img src="./assets/before-after.svg" alt="Varsayılan AI çıktısı ile web-craft çıktısı karşılaştırması" width="100%" />
</p>

---

## Çalışma akışı

`web-craft`, **progressive disclosure** kullanır: ana `SKILL.md` kısa tutulur, agent o an ihtiyaç duyduğu referans dosyasını okur.

<p align="center">
  <img src="./assets/workflow.svg" alt="web-craft 6 adımlı çalışma akışı" width="100%" />
</p>

---

## Hızlı kurulum

### Tek komut (`skills` CLI)

```bash
npx skills add thommybabaprs/web-craft
```

### Windows (PowerShell)

```powershell
git clone https://github.com/thommybabaprs/web-craft.git; cd web-craft; .\install.ps1
```

Hedef seçenekleri: `-Target antigravity` (varsayılan), `-Target claude`, `-Target cursor`, `-Target codex`, `-Target project` (`.agents/skills/web-craft`).

### macOS / Linux (Bash)

```bash
git clone https://github.com/thommybabaprs/web-craft.git && cd web-craft && bash ./install.sh
```

---

## Proje tipine göre yığın seçimi

<p align="center">
  <img src="./assets/stack-map.svg" alt="Proje tipine göre yığın seçim matrisi" width="100%" />
</p>

---

## Hazır kullanım örnekleri

| Mod | Örnek komut | Ne yapar? |
|---|---|---|
| **Build** | `"web-craft ile fatura mutabakat SaaS'ı için sade açık temalı landing page yap."` | 5 satırlık tasarım sözleşmesi yazar, font/palet/yığın seçer, hero ve boş/hata durumlarını kurar, `slop-lint.mjs` ve tarayıcı kontrolü yapar |
| **Refactor / Unslop** | `"src/components üzerinde web-craft unslop çalıştır, çok jenerik duruyor."` | Klişeleri bulur, 9 sıralı geçişle temizler (boşluk → renk → ikon → metin → tipografi → yerleşim → detay → görsel → hareket) |
| **Polish** | `"Markayı yeniden tasarlamadan fiyatlandırma bölümüne web-craft polish uygula."` | Mevcut görsel dili koruyarak hizalama, eş merkezli köşeler, kontrast ve hareketleri iyileştirir |
| **Critique / Audit** | `"localhost:3000 ekranını web-craft ile denetle ve hataları önem sırasına göre listele."` | `390`, `768`, `1280`, `1440` boyutlarında kontrol edip somut düzeltme listesi verir |

---

## Dahili tarayıcı (`scripts/slop-lint.mjs`)

Bağımlılıksız Node.js betiği. Node kurulu her yerde çalışır:

```bash
node ./scripts/slop-lint.mjs src
node ./scripts/slop-lint.mjs src --strict
```

Kontrol ettiği kurallar: `MOTION-01`–`04` (`ease-in`, `transition: all`, 500ms+ geçiş, `prefers-reduced-motion`), `A11Y-01`–`03` (`outline-none`, `div`/`span` `onClick`, engellenmiş `onPaste`), `SLOP-01`–`02` (mor/indigo gradyan ve glow), `COPY-01`–`03` (`lorem ipsum`, `01 //`, `...` yerine `…`), `FONT-01` (`Inter`/`Roboto`/`Arial` varsayılanı).

---

## 91 kaynaklı özet

| Kategori | Sayı | Dosya |
|---|---:|---|
| UI bileşen, grafik ve temel araçlar | 28 | [ui-stack-catalog.md](./references/ui-stack-catalog.md) |
| AI tasarım skill'leri ve anti-slop repoları | 21 | [ui-stack-catalog.md](./references/ui-stack-catalog.md) |
| Hareket, 2D/3D, video ve shader araçları | 19 | [motion-and-3d.md](./references/motion-and-3d.md) |
| İlham, gerçek dünya akışları ve kürasyon | 15 | [inspiration-and-assets.md](./references/inspiration-and-assets.md) |
| Bölüm kalıpları, marka, tipografi, ikon ve arka plan | 8 | [inspiration-and-assets.md](./references/inspiration-and-assets.md) |

---

## Lisans

[MIT](./LICENSE). Ücretli veya kapalı kaynak araçlar repo içine kopyalanmamıştır; yalnızca referans tablolarında lisans ve fiyat notlarıyla listelenmiştir.

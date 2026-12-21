<div align="center">

<img src="./assets/banner.jpg" alt="web-craft banner" width="100%" />

<br />

# web-craft

**Tek bir skill çağrısıyla jenerik AI şablonlarından uzak web siteleri, SaaS panelleri, AI ajan arayüzleri ve landing page'ler üretmek için modüler tasarım mühendisliği skill'i.**

<p>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-111115?style=flat-square&labelColor=0A0A0C" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/kaynak-91%20se%C3%A7ili-FF4D1A?style=flat-square&labelColor=0A0A0C" alt="91 seçili kaynak" />
  <img src="https://img.shields.io/badge/destek-Antigravity%20%7C%20Claude%20%7C%20Cursor%20%7C%20Codex-F4F4F0?style=flat-square&labelColor=0A0A0C" alt="Desteklenen araçlar" />
</p>

[English](./README.md) · [Türkçe](./README.tr.md) · [SKILL.md](./SKILL.md) · [Referanslar](./references/)

</div>

---

## Ne işe yarar?

Kodlama agent'ları yönlendirilmediğinde benzer şablonlara düşer: mor gradyanlar, `Inter` fontu, 3 eşit ikonlu kart, başlığı tekrarlayan alt başlıklar, hantal `ease-in` geçişleri ve unutulmuş boş/hata durumları.

`web-craft`, bu süreci tek bir skill içinde toplar. Bağlam penceresini şişirmemek için **progressive disclosure** kullanır: ana `SKILL.md` kısa bir akış sunar, agent yalnızca o an ihtiyaç duyduğu referans dosyasını okur.

<p align="center">
  <img src="./assets/workflow.svg" alt="web-craft 6 adımlı çalışma akışı" width="100%" />
</p>

---

## Hızlı kurulum

### Windows (PowerShell)

```powershell
# Antigravity (global — varsayılan)
.\install.ps1

# Diğer araçlar
.\install.ps1 -Target claude
.\install.ps1 -Target cursor
.\install.ps1 -Target codex

# Sadece aktif proje (.agents/skills/web-craft)
.\install.ps1 -Target project
```

### macOS / Linux (Bash)

```bash
# Antigravity (global — varsayılan)
bash ./install.sh

# Diğer araçlar
bash ./install.sh --target claude
bash ./install.sh --target cursor
bash ./install.sh --target codex

# Sadece aktif proje (.agents/skills/web-craft)
bash ./install.sh --target project
```

### GitHub üzerinden tek komutla kurulum

```bash
# skills CLI ile
npx skills add thommybabaprs/web-craft

# Veya klonlayıp kurulum betiğiyle (macOS/Linux)
git clone https://github.com/thommybabaprs/web-craft.git && cd web-craft && bash ./install.sh
```

Windows PowerShell:

```powershell
git clone https://github.com/thommybabaprs/web-craft.git; cd web-craft; .\install.ps1
```

---

## Çalışma modları

- **Build:** 5 satırlık tasarım sözleşmesi → referans okuma → yığın seçimi → token ve hero öncelikli kodlama → boş/yüklenme/hata durumları → anti-slop geçişi → tarayıcıda son kontrol.
- **Refactor / Unslop:** Mevcut bir arayüzü denetler, 9 sıralı geçişle temizler (boşluk, renk, ikon, metin, tipografi, yerleşim, detay, görsel, hareket).
- **Polish:** Mevcut görsel dili bozmadan hedefli iyileştirme yapar.
- **Critique / Audit:** Kodu ve ekranı inceleyip önceliklendirilmiş (`blocking`, `major`, `minor`) bulgular listeler.

---

## Dosya yapısı

```text
web-craft/
├── SKILL.md                           # Ana giriş noktası ve 6 adımlı akış
├── assets/
│   ├── banner.jpg                     # Minimalist Swiss editöryal banner
│   └── workflow.svg                   # 6 adımlı akış diyagramı
├── references/
│   ├── anti-slop.md                   # Görsel yasaklar, U1–U7 metin kuralları, 9 geçişli temizlik
│   ├── design-engineering.md          # Tipografi, renk, eş merkezli köşe, gölge, erişilebilirlik, form
│   ├── motion-and-3d.md               # Easing/süre/spring kuralları + 19 hareket/2D/3D/shader kaynağı
│   ├── ui-stack-catalog.md            # 28 UI/grafik/temel araç + 21 açık kaynak skill kredisi
│   ├── inspiration-and-assets.md      # 15 ilham/akış sitesi + 8 bölüm/marka/ikon/arka plan + MCP listesi
│   └── finish-gate.md                 # Ekran boyutları, durum ve son kontrol listesi
├── install.ps1                        # Windows kurulum betiği
├── install.sh                         # macOS/Linux kurulum betiği
├── README.md                          # İngilizce dokümantasyon
├── README.tr.md                       # Türkçe dokümantasyon
└── LICENSE                            # MIT Lisansı
```

---

## Lisans

[MIT](./LICENSE). Ücretli veya kapalı kaynak araçlar (`Kobra`, `Aceternity UI Pro`, `Mobbin Pro` vb.) repo içine kopyalanmamıştır; yalnızca referans tablolarında lisans ve fiyat notlarıyla listelenmiştir.

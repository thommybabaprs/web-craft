# Contributing

Pull requests and resource suggestions are welcome. Keep additions concrete, verifiable, and free of hype.

## Adding a resource

1. Use the [Suggest a resource](./.github/ISSUE_TEMPLATE/add-resource.yml) template or open a PR editing the matching file inside `skills/web-craft/references/`:
   - UI libraries, primitives, charts, core tools, and skill credits: [skills/web-craft/references/ui-stack-catalog.md](./skills/web-craft/references/ui-stack-catalog.md)
   - Aesthetic styles and `DESIGN.md` hubs: [skills/web-craft/references/aesthetic-styles.md](./skills/web-craft/references/aesthetic-styles.md)
   - Motion, smooth scroll, 2D/3D, video, and shader tools: [skills/web-craft/references/motion-and-3d.md](./skills/web-craft/references/motion-and-3d.md)
   - Inspiration galleries, fonts, icons, color systems, and generators: [skills/web-craft/references/inspiration-and-assets.md](./skills/web-craft/references/inspiration-and-assets.md)
2. Mirror any added resource inside `site/src/data/resources.js` so the live explorer stays in sync.
3. Update resource counts in `README.md`, `README.tr.md`, and `.github/workflows/validate.yml`.

## Editing rules, `slop-lint.mjs`, or upstream links

- Keep all skill files inside `skills/web-craft/` so `npx skills add` installs only the lean skill folder.
- Pin external upstream repository references to verified commit SHAs (never moving `main` URLs).
- Before opening a PR, run:

```bash
npm run check
npm run lint:self
bash -n install.sh
```

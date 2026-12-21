# Contributing

Pull requests and resource suggestions are welcome. Keep additions concrete, verifiable, and free of hype.

## Adding a resource

1. Use the [Suggest a resource](./.github/ISSUE_TEMPLATE/add-resource.yml) template or open a PR editing the matching file inside `references/`:
   - UI libraries, charts, core tools, and skill credits: [references/ui-stack-catalog.md](./references/ui-stack-catalog.md)
   - Motion, 2D/3D, video, and shader tools: [references/motion-and-3d.md](./references/motion-and-3d.md)
   - Inspiration galleries, flows, brand, icon, and background sites: [references/inspiration-and-assets.md](./references/inspiration-and-assets.md)
2. Include the real URL, license or pricing model, and a concrete sentence explaining when to use it.
3. Update resource counts in `README.md` and `README.tr.md` if you add or remove entries.

## Editing rules or `slop-lint.mjs`

- Keep `SKILL.md` concise so context usage stays low; put bulky checklists inside `references/`.
- Avoid duplicate rules across files.
- Before opening a PR, run:

```bash
node --check scripts/slop-lint.mjs
bash -n install.sh
```

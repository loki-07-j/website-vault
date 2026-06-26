# Website Vault — Tech Stack & Package Reference

**This is the canonical list of packages used on every build.** Consult it
before starting any new template so the stack stays consistent across all 141.

> Note: **"UI/UX Pro Max" is a design *skill*, not an npm package.** It informs
> palette, typography, spacing and accessibility decisions — it installs nothing
> and must never appear in `package.json`.

---

## 1. Core stack — EVERY template ships with this

| Package | Role |
|---|---|
| `react`, `react-dom` | UI runtime |
| `react-router-dom` | Multi-page routing (16-page standard) |
| `framer-motion` | All animation: scroll reveals, parallax, transitions, micro-interactions |
| `lucide-react` | Icons — **SVG only, never emoji** |
| `clsx` + `tailwind-merge` | Safe conditional class merging via `src/utils/cn.ts` |

**Dev / build:** `typescript`, `vite`, `@vitejs/plugin-react`, `tailwindcss`,
`postcss`, `autoprefixer`, `@types/react`, `@types/react-dom`.

### Pinned versions for templates (stable, buyer-friendly)
Keep templates on the **React 18 line** so a buyer can `npm install` with zero
surprises:

```jsonc
"dependencies": {
  "@react-three/fiber": "^8.17.10",
  "@react-three/drei": "^9.114.0",
  "three": "^0.169.0",
  "clsx": "^2.1.1",
  "framer-motion": "^11.3.8",
  "lucide-react": "^0.414.0",
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.26.0",
  "tailwind-merge": "^2.5.2"
},
"devDependencies": {
  "@types/react": "^18.3.3",
  "@types/react-dom": "^18.3.0",
  "@types/three": "^0.169.0",
  "@vitejs/plugin-react": "^4.3.1",
  "autoprefixer": "^10.4.19",
  "postcss": "^8.4.40",
  "tailwindcss": "^3.4.7",
  "typescript": "^5.5.3",
  "vite": "^5.4.0"
}
```

---

## 2. React Three Fiber — 3D (from template #3 onward)

| Package | Role |
|---|---|
| `@react-three/fiber` | React renderer for three.js |
| `@react-three/drei` | Helpers (Environment, Float, useGLTF, OrbitControls, etc.) |
| `three` | 3D engine |
| `@types/three` (dev) | Types |

> **Use R3F v8 + drei v9 (NOT v9/v10).** R3F v9 requires React 19; our templates
> are React 18, so the v8 line is the correct, compatible choice.

### Rules for using R3F (performance is non-negotiable — 95+ Lighthouse goal)
1. **Lazy-load it.** Wrap the 3D scene in `React.lazy` + `Suspense` so three.js
   (~150 KB+) never lands in the initial bundle. Show a static poster/fallback.
2. **Gate on `prefers-reduced-motion`** — render a static image instead of an
   animated canvas when the user opts out.
3. **Gate on device** — skip/Simplify the canvas on small screens; never block
   first paint with it.
4. **One hero moment, not everywhere.** Use 3D where it earns its weight
   (hero product/scene), not as decoration on every section.
5. **Compress GLTF/textures** (draco / ktx2) and keep poly counts sane.

---

## 3. Marketplace-only packages (NOT for templates)

These live in the root Website Vault app only:

| Package | Role |
|---|---|
| `lenis` | Smooth momentum scrolling |
| `jspdf` | In-browser "prompt → PDF" download (lazy-loaded) |

---

## 4. Hard rules

- **No dead dependencies.** If it's in `package.json`, it must be imported. (We
  already removed `@paper-design/shaders-react` once — don't reintroduce bloat.)
- **No new heavy libs without reason.** Prefer Framer Motion + CSS transforms.
  Reach for R3F only for genuine 3D.
- **Icons = Lucide SVG**, never emoji.
- **Every template must look unique** — different theme, layout AND navbar.
  See [project memory] / [README.md](./README.md).
- **Two asset folders only:** `public/assets/images` + `public/assets/videos`.

---

## 5. Quick scaffold install (per new template)

```bash
cd templates/<category>/<NN-name>
npm install
npm run dev      # http://localhost:5173
```

Built-from-this-doc `package.json` already includes everything above.

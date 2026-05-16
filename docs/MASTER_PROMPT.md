# Claude Code — Master Prompt

## Project Overview
You are building a production-ready Next.js web application. The UI is designed in HTML wireframes located in `/docs`. Your job is to faithfully translate those wireframes into React components using **shadcn/ui** and **tweakcn** styling conventions.

---

## Tech Stack
- **Framework**: Next.js (App Router)
- **UI Library**: shadcn/ui
- **Styling**: Tailwind CSS v4 + tweakcn custom theme
- **Fonts**: Inter / Manrope (sans), Cormorant Garamond / Playfair Display (serif), JetBrains Mono (mono)
- **Language**: TypeScript

---

## Design System — tweakcn Theme

The project uses a custom tweakcn theme. All CSS variables are already defined in `globals.css`. **Never hardcode colors or spacing** — always use the semantic tokens below.

### Key Design Tokens
| Token | Light | Dark |
|---|---|---|
| `--background` | `#ffffff` | `#000000` |
| `--foreground` | `#111111` | `#ffffff` |
| `--primary` | `#000000` | `#ffffff` |
| `--primary-foreground` | `#ffffff` | `#000000` |
| `--secondary` | `#f5f5f5` | `#111111` |
| `--muted-foreground` | `#666666` | `#a3a3a3` |
| `--border` | `#e5e5e5` | `#262626` |
| `--accent` | `#000000` | `#ffffff` |

### Design Principles derived from the theme
- **Zero border radius** (`--radius: 0rem`) — all corners are sharp/square. Do NOT use `rounded-*` classes unless explicitly instructed.
- **Zero shadows** — the theme uses flat, shadowless design. Avoid `shadow-*` classes.
- **Tight letter spacing** — `--tracking-normal: -0.02em` is applied globally to body.
- **Monochromatic palette** — the design is strictly black/white/grey. Do not introduce color.
- **Minimal, editorial aesthetic** — think high-end editorial / luxury brand.

### Typography Usage
```tsx
// Headings — use serif font
<h1 className="font-serif text-4xl tracking-tight">Heading</h1>

// Body — uses sans (applied globally)
<p className="text-muted-foreground">Body text</p>

// Labels / UI — use sans, uppercase, tight tracking
<span className="font-sans text-xs uppercase tracking-widest">Label</span>
```

---

## Wireframes Reference

The following wireframes live in `/docs`. Read them before building any component:

| File | Purpose |
|---|---|
| `Home Page Wireframe.html` | Full home page layout — sections, hierarchy, spacing |
| `Footer Wireframes.html` | Footer layout — columns, links, legal copy |
| `tweaks-panel.jsx` | Reference component showing tweakcn token usage patterns |

### How to read the wireframes
1. Open the HTML file in a browser or read the source.
2. Note section names, component groupings, and text hierarchy.
3. Map each wireframe block to a shadcn component or a custom component.
4. Preserve the spacing rhythm and visual weight from the wireframe.

---

## Component Conventions

### File Structure
```
src/
  app/
    page.tsx              ← Home page
    layout.tsx            ← Root layout with fonts
  components/
    ui/                   ← shadcn primitives (auto-generated, do not edit)
    layout/
      header.tsx
      footer.tsx
    sections/             ← Page sections (hero, features, etc.)
    shared/               ← Reusable components
```

### Component Rules
1. **Always use shadcn primitives** (`Button`, `Card`, `Input`, etc.) as the base — never build from raw HTML if a shadcn component exists.
2. **Use semantic token classes** like `bg-background`, `text-foreground`, `border-border`, `text-muted-foreground`.
3. **Dark mode is supported** via the `.dark` class on `<html>`. Use `dark:` variants where needed.
4. **No hardcoded hex values** in JSX or CSS modules. Use only Tailwind utility classes mapped to the tweakcn tokens.
5. **Square corners everywhere** — if you see `rounded`, remove it unless it's `rounded-none` or a pill button explicitly shown in the wireframe.

### Button Patterns
```tsx
// Primary CTA
<Button variant="default">Get Started</Button>

// Secondary / Ghost
<Button variant="outline">Learn More</Button>
<Button variant="ghost">View All</Button>
```

### Spacing Scale
Use Tailwind spacing that maps to `--spacing: 0.25rem`. Prefer multiples of 4: `p-4`, `p-8`, `p-16`, `gap-4`, `gap-8`, etc. Section padding should be generous: `py-16` to `py-24`.

---

## Page Build Instructions

### 1. Home Page (`app/page.tsx`)
- Reference: `/docs/Home Page Wireframe.html`
- Break the page into section components under `components/sections/`
- Each section is a named export, e.g. `HeroSection`, `FeaturesSection`, `TestimonialsSection`
- Import and compose them in `page.tsx`
- The page should be fully responsive: mobile-first, then `md:` and `lg:` breakpoints

### 2. Footer (`components/layout/footer.tsx`)
- Reference: `/docs/Footer Wireframes.html`
- Should include: logo/brand, navigation columns, social links, legal/copyright line
- Use CSS Grid for the column layout
- Bottom border separator: `border-t border-border`

---

## shadcn Component Installation
Before using a shadcn component, install it if not already present:
```bash
npx shadcn@latest add <component-name>
```
Common ones for this project: `button`, `card`, `input`, `separator`, `navigation-menu`, `sheet`, `badge`, `accordion`.

---

## Dos and Don'ts

| ✅ Do | ❌ Don't |
|---|---|
| Use `bg-background`, `text-foreground` | Hardcode `bg-white` or `text-black` |
| Use `border-border` | Use `border-gray-200` |
| Keep corners square | Add `rounded-lg` or `rounded-md` |
| Follow wireframe section order | Reorder or skip sections |
| Use `font-serif` for display headings | Use sans for hero headlines |
| Add `dark:` variants | Ignore dark mode |
| Use shadcn `Button` | Use raw `<button>` |

---

## First Task Checklist
When starting, do the following in order:

- [ ] Read `/docs/Home Page Wireframe.html` fully
- [ ] Read `/docs/Footer Wireframes.html` fully
- [ ] Read `/docs/tweaks-panel.jsx` for token usage patterns
- [ ] Confirm `globals.css` has the tweakcn CSS variables pasted in
- [ ] Confirm `tailwind.config.ts` (or inline `@theme`) maps tokens correctly
- [ ] Install required shadcn components
- [ ] Build `Footer` component first (simpler, establishes patterns)
- [ ] Build Home page sections top to bottom

---

## Questions to Ask Before Building
If anything in the wireframe is ambiguous, ask:
1. Is this section above or below the fold?
2. Is this a static layout or does it need interactivity (accordion, tabs, carousel)?
3. Are there any breakpoint-specific layout changes shown?
4. Should CTAs link to internal routes or external URLs?

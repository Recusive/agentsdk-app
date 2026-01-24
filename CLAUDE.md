# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AgentSDK landing page and documentation site for Recursive Labs. Built with Next.js 16, React 19, and Tailwind CSS 4.

**Package Manager: Bun** (do not use npm or yarn)

## Commands

```bash
# Development (uses Turbopack)
bun run dev

# Production build
bun run build

# Start production server
bun run start

# Linting
bun run lint

# Type checking
bun run typecheck
```

## Architecture

### Tech Stack
- **Next.js 16** with App Router and Turbopack
- **React 19**
- **Tailwind CSS 4** with CSS-based configuration (`@theme` in globals.css)
- **MDX** for blog content (configured via `@next/mdx`)
- **Geist** font family (sans and mono)
- **Lucide React** for icons

### Styling System

Tailwind v4 uses CSS-based configuration. Design tokens are defined in `app/globals.css` using `@theme`:

```css
@theme {
  --color-background: #e8e0d5;
  --color-accent: #e07a6b;
  --font-sans: var(--font-geist-sans), ...;
}
```

Brand colors: `brand-oat`, `brand-clay`, `brand-sand`, `brand-coral`, `brand-brown`, `brand-heather`, `brand-olive`, `brand-fig`

Semantic colors: `background`, `foreground`, `muted`, `accent`, `border`, `card-bg`

Dark mode is handled via `.dark` class overrides.

### Route Structure

Components are colocated with their routes:

```
app/
├── page.tsx              # Landing page
├── layout.tsx            # Root layout (fonts, metadata)
├── globals.css           # Tailwind v4 theme config
├── blog/
│   ├── page.tsx          # Blog listing
│   ├── BlogCard.tsx
│   ├── BlogList.tsx
│   └── [slug]/page.tsx   # Dynamic blog posts
├── docs/
│   ├── layout.tsx        # Docs sidebar layout
│   └── page.tsx          # Docs landing (placeholder)
└── pricing/
    ├── page.tsx
    └── PricingTable.tsx
```

### TypeScript Configuration

Strict mode enabled with additional checks:
- `noImplicitAny`, `strictNullChecks`, `noUnusedLocals`, `noUnusedParameters`
- `noUncheckedIndexedAccess`, `noPropertyAccessFromIndexSignature`
- All functions require explicit return types (ESLint rule)

### ESLint Rules

Key enforced rules:
- `@typescript-eslint/explicit-function-return-type`: error
- `@typescript-eslint/no-explicit-any`: error
- `import/order`: alphabetized with newlines between groups
- `no-console`: error (except warn/error)

### MDX Support

MDX components are defined in `mdx-components.tsx`. Blog posts can use `.mdx` files in `app/blog/[slug]/`.

# CLAUDE.md

> **Last Updated:** January 25, 2025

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

# Linting with auto-fix
bun run lint:fix

# Type checking
bun run typecheck

# Formatting (Prettier)
bun run format

# Check formatting without writing
bun run format:check

# Security audit
bun run audit

# Security audit with auto-fix
bun run audit:fix

# Run all checks (typecheck + lint + format:check)
bun run check
```

## Code Quality Workflow

**IMPORTANT:** After making any code changes, always run verification checks before considering the task complete:

```bash
# Run after every code change
bun run check
```

This runs typecheck, lint, and format:check to ensure:

1. No TypeScript errors or type mismatches
2. No ESLint violations (strict rules are enforced)
3. Code follows Prettier formatting conventions

If any check fails, fix the issues before proceeding:

- Use `bun run lint:fix` for auto-fixable lint issues
- Use `bun run format` to auto-format code with Prettier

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

### ESLint Configuration

Uses ESLint 9 flat config (`eslint.config.mjs`) with TypeScript-ESLint strict mode.

Key enforced rules:

- `@typescript-eslint/explicit-function-return-type`: error (all functions need return types)
- `@typescript-eslint/no-explicit-any`: error
- `@typescript-eslint/no-floating-promises`: error
- `@typescript-eslint/no-misused-promises`: error
- `@typescript-eslint/no-unused-vars`: error (prefix with `_` to ignore)
- `no-console`: warn (except warn/error)
- React Hooks rules from `eslint-plugin-react-hooks`
- Next.js rules from `@next/eslint-plugin-next`

### Prettier Configuration

Prettier is configured in `.prettierrc` with these settings:

- Single quotes
- Semicolons required
- 100 character print width
- ES5 trailing commas
- 2-space indentation

ESLint is configured with `eslint-config-prettier` to disable conflicting rules.

### MDX Support

MDX components are defined in `mdx-components.tsx`. Blog posts can use `.mdx` files in `app/blog/[slug]/`.

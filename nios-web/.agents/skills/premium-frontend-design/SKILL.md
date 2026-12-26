---
name: premium-frontend-design
description: Designs and implements premium, accessible, responsive interfaces for this Next.js 16, React 19, TypeScript, Tailwind CSS v4, and shadcn/ui project. Use when creating or improving pages, layouts, UI components, visual polish, responsive behavior, accessibility, frontend performance, or SEO.
user-invocable: true
---

# Premium Frontend Design

Build purposeful, professional interfaces that extend the existing NIOS design system rather than producing generic landing-page patterns.

## Project context

- Framework: Next.js 16 with React 19 and TypeScript.
- Styling: Tailwind CSS v4. Global design tokens are in `src/app/globals.css`.
- UI primitives: shadcn/ui components are in `src/components/ui`; use them before creating a custom primitive.
- Icons: use `lucide-react` icons already installed in the project.
- Motion: use the installed `motion` package when animation adds clarity; respect reduced-motion preferences.
- Forms: use `react-hook-form`, `zod`, and `@hookform/resolvers` for validated interactive forms.
- Data views: use `@tanstack/react-table` for advanced tables and Recharts through the shadcn chart component when charts are needed.
- Notifications: use `sonner` for transient feedback.

## Workflow

1. Inspect the target page, adjacent components, global CSS, and existing patterns before changing code.
2. Identify the page goal, key user action, content hierarchy, and responsive breakpoints.
3. Reuse an existing project component or shadcn/ui primitive first. For a missing component, search the configured shadcn registry before implementing it manually.
4. Keep server components by default. Add `"use client"` only for browser APIs, state, effects, or event handlers.
5. Implement responsive layouts mobile-first. Verify narrow mobile, tablet, desktop, keyboard, and reduced-motion behavior.
6. Run the narrowest relevant lint, type, or build check after modifying UI code and correct new failures.

## Visual system

- Preserve the institutional palette and semantic tokens defined in `src/app/globals.css`.
- Use the existing Inter, Manrope, and Noto Sans Devanagari typography setup. Do not introduce unrelated font dependencies without an explicit request.
- Create hierarchy with typography, spacing, alignment, contrast, and restrained surfaces—not decorative clutter.
- Use gradients, motion, and effects only when they reinforce hierarchy or feedback. Avoid continuously animated or distracting backgrounds.
- Use a consistent spacing rhythm and readable measure. Prefer `gap-*` layouts over margin stacks.
- Avoid generic AI patterns: oversized vague hero copy, arbitrary gradient blobs, excessive rounded cards, repeated section layouts, or meaningless statistics.

## Components and interaction

- Compose shadcn/ui components rather than duplicating buttons, dialogs, fields, alerts, navigation, and loading states.
- Use semantic colors and component variants rather than hard-coded one-off colors in reusable components.
- Include loading, empty, error, disabled, hover, focus-visible, and keyboard states when applicable.
- Use `next/image` for non-trivial imagery, with meaningful `alt` text; use empty alt text only for purely decorative images.
- Prefer progressive disclosure for dense content; use dialogs, sheets, accordions, tabs, and tooltips appropriately.
- Use `next/link` for internal navigation, and include `rel="noopener noreferrer"` for external links opened in a new tab.

## Accessibility and quality

- Use semantic landmarks, correctly nested headings, labeled controls, descriptive links, and native buttons for actions.
- Never rely only on color to convey meaning. Meet contrast requirements and preserve the existing focus style.
- Every dialog, sheet, popover, menu, and alert must be accessible through keyboard and have its required accessible title or label.
- Respect `prefers-reduced-motion`; avoid motion that blocks reading or interaction.
- Keep client-side JavaScript minimal, avoid layout shift, and avoid unnecessary client components.
- Provide page-specific metadata and structured, descriptive content where a page is added or substantially changed.

## Completion checklist

- The interface matches the existing NIOS visual language.
- Desktop, tablet, and mobile layouts are intentional and usable.
- Interactive states and keyboard navigation work.
- New dependencies are justified and already installed or explicitly requested.
- Relevant validation passes with no newly introduced errors.

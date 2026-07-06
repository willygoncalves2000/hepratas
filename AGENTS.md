# Repository Guidelines

## Project Context

HE Pratas is a simplified e-commerce for a silver 925 jewelry store. Build an elegant shopping experience with mocked data first. Purchases must be completed through WhatsApp, not through login, accounts, checkout, or payment integrations.

## Stack & Architecture

Use Next.js with App Router, TypeScript across 100% of the codebase, and Tailwind CSS. Prefer Server Components and use Client Components only for browser APIs or local state. Keep business logic out of route pages; pages should compose reusable components and call application/domain helpers.

Organize code to support future migration to a database, CMS, and payment gateway.

```text
src/app/              App Router pages and layouts
src/components/ui/    Generic visual components
src/components/shop/  Product, category, and commerce components
src/data/             Mocked product/category data
src/domain/           Types, entities, and business rules
src/lib/              Shared utilities and integrations
```

## Required Pages

Implement: Home, Category, Product detail page (PDP), Como comprar, Cuidados com sua joia, Sobre, and Contato. The buy button must generate a ready-to-send WhatsApp message with the product name and product page link.

## Visual Direction

Use a mobile-first layout inspired by modern jewelry stores. Favor rose, nude, white, off-white, silver, and graphite; avoid vibrant colors. Product cards should feel refined, with sophisticated typography, polished spacing, delicate imagery, and smooth microinteractions.

## Coding Style & Rules

Write clean, reusable TypeScript with no `any`. Avoid duplication, unrelated refactors, and logic directly inside pages. Separate UI components from business components. Follow Clean Code, SOLID, and Clean Architecture where they clarify the project.

Use `PascalCase` for components/types, `camelCase` for variables/functions, and kebab-case for route segments. Extract repeated Tailwind patterns into components.

## Build, Test, and Development Commands

Document actual commands once the Next.js project is initialized. Expected commands:

```bash
npm run dev      # Start local development
npm run build    # Create production build
npm run lint     # Run lint checks
npm test         # Run tests when configured
```

Do not install dependencies without first explaining the reason.

## Testing Guidelines

Add tests for domain helpers, WhatsApp message generation, data mapping, and commerce components. Use names such as `product-card.test.tsx` or `whatsapp-message.test.ts`.

## Workflow Rules

Before implementing any task, explain the plan, list files to create, and list files to change. Never do work beyond the request. If a missing decision or extra feature seems necessary, ask first.

Never remove existing code unnecessarily, refactor unrelated areas, install dependencies without explanation, or change global configuration without warning.

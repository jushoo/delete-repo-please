# AGENTS.md

This file provides guidelines for AI agents working in this repository.

## Project Overview

A Next.js 15 application with TypeScript, Tailwind CSS v4, and shadcn/ui components. Uses NextAuth v5 for GitHub authentication and Octokit for GitHub API operations.

## Build/Lint Commands

```bash
# Install dependencies
pnpm install

# Development server (uses Turbopack)
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint
```

**Note:** No test framework is currently configured. To add tests, install a testing framework like Vitest or Jest first.

## Code Style Guidelines

### TypeScript

- Use strict TypeScript mode (enabled in tsconfig.json)
- Prefer explicit type annotations for function parameters and return types
- Use interface for object shapes, type for unions/complex types
- Place shared types in `types/` directory or co-locate with components

### Naming Conventions

- **Components**: PascalCase (e.g., `Button.tsx`, `DataTable.tsx`)
- **Functions/Variables**: camelCase (e.g., `getRepoList`, `isPrivate`)
- **Types/Interfaces**: PascalCase (e.g., `Repo`, `ColumnDef`)
- **Constants**: UPPER_SNAKE_CASE for true constants
- **Files**: Use lowercase with hyphens for non-component files (e.g., `actions.ts`, `data-table.tsx`)

### Imports

- Use path alias `@/` for project imports
- Group imports: React/Next → External libraries → Internal (@/)
- Example:
  ```typescript
  import * as React from "react";
  import { redirect } from "next/navigation";
  import { Octokit } from "octokit";
  import { auth } from "@/auth";
  import { Button } from "@/components/ui/button";
  ```

### Component Patterns

- Use React Server Components by default
- Add `"use client"` directive only when using client-side features
- Add `"use server"` directive for Server Actions
- Use `cn()` utility from `@/lib/utils` for conditional class merging
- Prefer function declarations over arrow functions for components

### Styling

- Use Tailwind CSS v4 with `@theme inline` syntax
- Use CSS variables from `globals.css` for colors
- Follow shadcn/ui patterns for component styling
- Use `className` prop for customization

### Error Handling

- Throw errors in Server Actions for error cases
- Use try/catch blocks for async operations
- Log errors to console before throwing
- Example:
  ```typescript
  try {
    const response = await octokit.request(...);
    return response.data;
  } catch (error) {
    console.error("Error message:", error);
    throw new Error("User-friendly error message");
  }
  ```

### Server Actions

- Define Server Actions in `actions.ts` files
- Always check authentication at the start
- Use `revalidatePath()` after mutations
- Return serializable data or throw errors

### Formatting

- Use double quotes for strings
- Use 2 spaces for indentation
- Trailing commas in multi-line objects/arrays
- No semicolons required (consistent with existing codebase)

## Project Structure

```
app/                    # Next.js App Router
  api/                  # API routes
  dashboard/            # Dashboard page with actions
  layout.tsx            # Root layout
  page.tsx              # Home page
  globals.css           # Global styles
components/             # React components
  ui/                   # shadcn/ui components
lib/                    # Utility functions
  utils.ts              # cn() helper
types/                  # TypeScript type definitions
auth.ts                 # NextAuth configuration
middleware.ts           # Next.js middleware
```

## shadcn/ui Components

- Style: New York
- Base color: slate
- CSS variables enabled
- Use `npx shadcn add <component>` to add new components
- Components are in `components/ui/`

## Environment Variables

Required variables (see `.env.example`):
- `AUTH_SECRET` - NextAuth secret
- `AUTH_GITHUB_ID` - GitHub OAuth App ID
- `AUTH_GITHUB_SECRET` - GitHub OAuth App Secret

## Authentication

- Uses NextAuth v5 (Auth.js) with GitHub provider
- Session includes `accessToken` for GitHub API calls
- Middleware protects routes automatically
- Scopes: repo, user, delete_repo

# ADR-0001: Establish a TypeScript monorepo foundation

- **Status:** Accepted
- **Date:** 2026-12-12

## Context

Dr Notely has three client experiences and a shared backend. The product specification calls for shared API contracts, validation, design tokens, and utilities without forcing platform-specific UI code into every client.

## Decision

Use pnpm workspaces with TypeScript project references. Keep applications in `apps/`, reusable code in `packages/`, and backend services in their own application package. Start with a small Node HTTP API so the repository has a runnable server and a stable health contract before adding framework-specific application layers.

## Consequences

This gives the project a low-dependency, testable foundation and makes package boundaries explicit. Authentication, persistence, background processing, and client frameworks remain separate milestones rather than being represented by fake implementations.

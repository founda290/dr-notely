# Dr Notely

> Your Academic World. Intelligently Organised.

Dr Notely is an open-source, AI-powered academic operating system for students. The project is designed for an Android-first experience, a full-featured web application, and a dedicated public marketing website sharing a common backend and data model.

## Project status

**Phase 0 — Product and repository foundation.** This repository currently contains the product, engineering, design, and deployment specification that will guide implementation. The application is not yet available for download, and no production services or integrations are claimed to be connected.

## Product direction

- Android-first student experience with React Native, Expo, TypeScript, and Expo Router.
- Responsive web application with Next.js and TypeScript.
- Separate Next.js marketing website.
- Modular TypeScript backend with shared contracts and validation.
- Neon PostgreSQL, private object storage, asynchronous processing, and retrieval-augmented AI where appropriate.
- Offline-first access for core academic materials and study data.
- Contribution review and Notely Credits, with core learning features remaining free.
- Security, privacy, accessibility, and academic accuracy treated as first-class requirements.

## Repository layout

The planned monorepo layout is documented in [`docs/product-specification.md`](docs/product-specification.md). Implementation will be added incrementally under:

```text
apps/          Android, web, and landing applications
packages/      Shared contracts, validation, design tokens, and utilities
backend/       API, services, workers, and integrations
database/      Schema, migrations, seeds, and policies
infrastructure/ Deployment, monitoring, and CI/CD
docs/          Architecture, product, API, security, and development docs
```

## Getting involved

Read the [product specification](docs/product-specification.md) before proposing substantial changes. Contributions should be made through feature branches and pull requests, use Conventional Commits, include tests where applicable, and avoid exposing credentials or private student data.

See [`CONTRIBUTING.md`](CONTRIBUTING.md), [`SECURITY.md`](SECURITY.md), and [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) for the project policies.

## License

This project is currently in repository foundation phase. A final open-source license will be selected before implementation code is distributed for reuse.

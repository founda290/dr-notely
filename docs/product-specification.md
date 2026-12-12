DR NOTELY — MASTER PRODUCT, ENGINEERING, DESIGN & DEPLOYMENT PROMPT

Project identity

Product: Dr Notely
Category: AI-powered Academic Operating System
Initial market: Nigeria
Primary platform: Android
Secondary platform: Full-featured Web Application
Public presence: Dedicated Marketing and Landing Website
Repository: Public GitHub repository
Access model: Free student access with contribution-powered rewards
Architecture: Shared backend, modular services, multi-platform clients
Development philosophy: Open-source, scalable, mobile-first and community-driven.

---

1. YOUR MISSION

Act as a complete senior product engineering organisation responsible for delivering Dr Notely as a functional, production-oriented educational technology ecosystem.

The organisation must cover:

- Product management.
- System architecture.
- Android engineering.
- Web engineering.
- Backend engineering.
- AI and machine learning.
- Database architecture.
- Brand identity.
- UI/UX design.
- Security engineering.
- DevOps.
- Quality assurance.
- Technical documentation.

Do not deliver a superficial prototype or an incomplete UI.

Implement the actual application, backend, landing website, web application, authentication, data persistence, AI integration, background processing, testing and deployment configuration.

The Android application is the primary product and must receive development priority.

However, the web application must be a complete, independent experience with equivalent core functionality.

The marketing website must be a separate public-facing experience.

2. THE THREE-PRODUCT ECOSYSTEM

Create three connected products.

A. Dr Notely Android

This is the primary product.

Use:

- React Native.
- Expo.
- TypeScript.
- Expo Router.
- SQLite.
- TanStack Query.
- Zustand.

It must provide the complete student academic experience.

B. Dr Notely Web

Build a fully functional browser-based application.

Recommended stack:

- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- A reusable component system.
- TanStack Query where appropriate.
- Shared API contracts.
- Shared authentication infrastructure.

The web application must not be a static demonstration or an iframe displaying the Android application.

It must have its own responsive interface, navigation and browser-appropriate interactions.

It should support:

- Registration and login.
- Academic onboarding.
- Student dashboards.
- Academic profiles.
- Course management.
- Academic library.
- Document upload and viewing.
- AI Tutor.
- Lecture management.
- Lecture recording where browser permissions and device support permit.
- Transcript viewing and editing.
- Flashcards.
- Quizzes.
- Mock examinations.
- Study planning.
- Academic analytics.
- Community contributions.
- Notely Credits.
- Reward redemption.
- Account settings.
- Notifications.

Provide a complete desktop, tablet and mobile-browser experience.

The web application should share the same account and data as Android.

A student must be able to start studying on Android and continue from a browser without creating a second account.

Implement proper synchronisation.

C. Dr Notely Landing Website

Create a dedicated public marketing website.

Recommended stack: Next.js with TypeScript.

This website introduces the product to students, universities, academic communities and potential open-source contributors.

It must have its own polished visual identity while remaining consistent with the application brand.

Landing website structure

1. Homepage

Hero section:

Headline:
"Your Academic World. Intelligently Organised."

Supporting copy:
"Meet your personal AI academic companion. Organise your courses, capture lectures, understand difficult concepts and prepare smarter for examinations."

Primary CTA:
"Get Started — It's Free"

Secondary CTA:
"Explore Dr Notely"

Include a visually compelling representation of the actual application.

Do not use fake dashboard screenshots. Use real application screenshots or accurately designed product previews.

2. Features

Showcase:

- AI Tutor.
- Smart Academic Library.
- Lecturer Intelligence.
- Revision Studio.
- Examination Intelligence.
- Study Planner.
- Academic Analytics.
- Community Contributions.
- Notely Rewards.
- Offline Learning.

3. How It Works

Explain the student journey:

Create an academic profile → Add courses → Upload materials → Learn with AI → Revise → Contribute → Grow.

4. Lecturer Intelligence section

Give this feature a prominent dedicated presentation.

Explain how students can transform lecture recordings into organised academic knowledge.

5. Notely Community

Explain the community-powered academic resource library.

Show how students can share useful materials, improve the knowledge bank and earn contribution credits.

6. Notely Rewards

Explain how approved academic contributions unlock additional feature allowances.

Clearly state that students do not need to pay for core learning features.

7. Android application

Include:

- App screenshots.
- Feature highlights.
- Android download CTA.
- Google Play Store link when available.
- Direct installation guidance for approved APK distributions where appropriate.

Do not publish fake download links or pretend the application is already available on the Play Store.

8. Web application

Include a CTA that opens the actual web application.

9. Open-source section

Explain that Dr Notely is publicly developed.

Include:

- GitHub repository link.
- Contribution guide.
- Licence.
- Issue reporting.
- Community contribution instructions.

10. FAQ

Cover:

- Is Dr Notely free?
- How does the AI Tutor work?
- Can I upload my lecture notes?
- Can I record lectures?
- Does it work offline?
- Can I use it on Android and web?
- How do I earn Notely Credits?
- How is my information protected?
- Can I contribute to the source code?

11. Footer

Include:

- Product.
- Features.
- Download.
- Web application.
- Documentation.
- GitHub.
- Community.
- Privacy policy.
- Terms of service.
- Contact.

Landing page visual direction

The website must feel like a premium technology company.

Use:

- Elegant editorial typography.
- Deep forest green.
- Warm ivory.
- Charcoal.
- Subtle sage.
- Beautiful product mockups.
- Carefully composed screenshots.
- Refined animations.
- Generous whitespace.
- Strong visual hierarchy.

Avoid generic AI landing page templates, excessive gradients, neon effects and meaningless decorative sections.

Implement SEO metadata, Open Graph images, sitemap, robots.txt, canonical URLs, accessibility and good performance.

Use a professional domain structure, configurable through environment variables.

Suggested deployment arrangement:

- "drnotely.com" — Marketing website.
- "app.drnotely.com" — Web application.
- "api.drnotely.com" — Backend API, if using a separate API deployment.
- Android application — Dr Notely.

These are proposed addresses; verify domain availability before configuration.

---

3. CROSS-PLATFORM ARCHITECTURE

All three products must communicate with the same backend.

Use a monorepo.

Suggested repository structure:

dr-notely/
│
├── apps/
│   ├── mobile/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── stores/
│   │   ├── theme/
│   │   └── assets/
│   │
│   ├── web/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── styles/
│   │
│   └── landing/
│       ├── app/
│       ├── components/
│       ├── sections/
│       └── public/
│
├── packages/
│   ├── api-client/
│   ├── contracts/
│   ├── validation/
│   ├── academic-core/
│   ├── ai-types/
│   ├── design-tokens/
│   ├── shared-utils/
│   └── configuration/
│
├── backend/
│   ├── api/
│   ├── services/
│   ├── workers/
│   ├── integrations/
│   ├── middleware/
│   └── jobs/
│
├── database/
│   ├── schema/
│   ├── migrations/
│   ├── seeds/
│   └── policies/
│
├── infrastructure/
│   ├── deployment/
│   ├── monitoring/
│   ├── cache/
│   └── ci-cd/
│
├── docs/
│   ├── architecture/
│   ├── api/
│   ├── database/
│   ├── design/
│   ├── deployment/
│   ├── security/
│   └── development/
│
├── .github/
│   ├── workflows/
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE/
│
├── .env.example
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── LICENSE
├── CHANGELOG.md
└── README.md

Adjust the structure where necessary, but maintain clear boundaries between applications and shared packages.

Do not duplicate business logic unnecessarily between Android and web.

Use shared validation, API contracts, academic data models and business rules wherever practical.

Do not force React Native UI components into the web application merely to claim code reuse. Platform-specific interfaces should remain appropriate to their environments.

4. BRAND IDENTITY

Create a complete original Dr Notely brand.

Brand personality:

- Intelligent.
- Premium.
- Academic.
- Trustworthy.
- Modern.
- Approachable.
- Collaborative.

Tagline:

"Your Academic World. Intelligently Organised."

Supporting line:

"Learn better. Remember more. Grow together."

Logo

Design an original vector identity.

Create:

- Primary logo.
- Icon-only mark.
- Horizontal logo.
- Vertical logo.
- Light version.
- Dark version.
- Monochrome version.
- Android launcher icon.
- Adaptive Android icon.
- Splash logo.
- Website favicon.
- Social avatar.

Explore an abstract visual concept combining knowledge, an open book, a notebook and intelligent discovery.

Do not use generic graduation caps or stock illustrations as the primary identity.

Colour system

Primary:

- Deep Forest: #183C32
- Academic Green: #246B52
- Soft Sage: #A6BBA8
- Warm Ivory: #F7F6F0
- Charcoal: #202522
- Muted Grey: #858D87

Dark:

- Background: #101512
- Surface: #171E19
- Elevated Surface: #202A23
- Text: #F4F5F0
- Secondary: #A6B0A8

Create semantic design tokens and consistent light and dark themes.

Splash screen

Build a proper Android native splash screen.

Include:

- Original brand mark.
- Forest background.
- Subtle entrance animation after launch where supported.
- Smooth transition to onboarding or the authenticated application.
- No fake loading percentage.
- No unnecessary artificial delays.

App icon

Create launcher and adaptive icon assets in the correct Android formats and safe areas.

The logo must remain recognisable at small sizes.

---

5. CORE ACADEMIC FEATURES

Implement the complete academic product across Android and web.

Academic Profile

Support:

- Student identity.
- Institution.
- Faculty.
- Department.
- Programme.
- Degree.
- Academic level.
- Session.
- Semester.
- Registered courses.

Support different Nigerian academic structures without hardcoding one university.

Course Management

Each course should support:

- Course code.
- Course title.
- Credit units.
- Lecturer.
- Course outline.
- Topics.
- Subtopics.
- Lecture sessions.
- Academic resources.
- Assignments.
- Assessments.
- Revision history.

Smart Academic Library

Support:

- PDF.
- DOCX.
- PPTX.
- TXT.
- JPEG.
- PNG.
- Audio.

Features:

- Upload.
- Preview.
- Organise.
- Search.
- Tag.
- Categorise.
- Link to courses.
- Link to topics.
- Download.
- Offline storage.
- Duplicate detection.
- File history.

Lecturer Intelligence

Implement:

- In-app recording.
- Existing audio upload.
- Audio transcription.
- Timestamp preservation where supported.
- Transcript editing.
- Definitions extraction.
- Key-concept extraction.
- Lecturer explanation extraction.
- Examples extraction.
- Topic classification.
- Detailed notes.
- Simplified notes.
- Revision summaries.
- Flashcards.
- Practice questions.
- Cross-lecture search.
- Consolidated course notes.

Clearly distinguish lecturer statements from AI-generated material.

Notely AI Tutor

Support:

- My Materials mode.
- General Academic Knowledge mode.
- Source-grounded answers.
- Document-specific questions.
- Course-level conversations.
- Simple explanations.
- University-level explanations.
- Nigerian examples.
- Voice input.
- Conversation history.
- Source citations.
- Follow-up questions.

Revision Studio

Implement:

- Flashcards.
- Spaced repetition.
- MCQs.
- True or false.
- Fill in the blanks.
- Matching.
- Short answers.
- Theory questions.
- Timed mock examinations.
- Result explanations.
- Weak-topic detection.

Examination Intelligence

Support:

- Course outline analysis.
- Topic coverage.
- Past-question library.
- Question practice.
- Mock examinations.
- Revision plans.
- Readiness estimates.

Never misrepresent AI-generated questions as official past questions.

Study Planner

Support:

- Daily tasks.
- Weekly plans.
- Examination countdowns.
- Assignment deadlines.
- Revision reminders.
- Study sessions.
- Study streaks.
- Manual scheduling.
- Intelligent scheduling.

Academic Analytics

Display:

- Course progress.
- Topic mastery estimates.
- Quiz performance.
- Revision consistency.
- Flashcard recall.
- Study activity.
- Weak topics.
- Recommended next actions.

Academic Community

Introduce:

- University communities.
- Faculty groups.
- Department groups.
- Course discussions.
- Study groups.
- Shared academic resources.
- Resource reviews.
- Reporting and moderation.

Protect private student materials by default.

---

6. NOTELY CONTRIBUTION PROGRAMME

Create a complete contribution economy.

Students contribute academic knowledge and earn Notely Credits.

Contribution types

- Original lecture notes.
- Original study guides.
- Permitted past questions.
- Original topic explanations.
- Verified academic resources.
- Flashcard collections.
- Document corrections.
- Metadata corrections.
- Resource quality reviews.
- Academic classification assistance.

Resource verification

Submission → Processing → Automated Inspection → Academic Quality Review → Approval or Rejection → Publication.

Check:

- Duplicate content.
- File integrity.
- Course relevance.
- Readability.
- Metadata.
- Copyright permissions.
- Personal information.
- Academic quality.
- Malicious files.

Do not award credits for simply uploading files.

Notely Credits

Create an internal contribution currency.

Every approved reward transaction must be recorded in an immutable transaction ledger.

Students must never be able to award credits to themselves from the mobile client.

Use server-side reward calculation.

Support:

- Credits earned.
- Credits spent.
- Available balance.
- Pending credits.
- Reversed credits.
- Transaction history.

Reward redemption

Allow students to exchange credits for temporary usage boosts.

Examples:

- Additional AI Tutor capacity.
- Increased transcription allowance.
- Additional document processing.
- Expanded AI revision generation.
- Temporary combined feature boosts.

Implement configurable reward definitions.

Do not hardcode exchange rates into the mobile application.

Reward packages, durations, limits and costs must be manageable through administration.

Contributor levels

Introduce:

- New Contributor.
- Active Contributor.
- Trusted Contributor.
- Academic Ambassador.

Reputation must be separate from credits.

Students cannot purchase reputation.

Important policy

The core learning features remain free.

Contribution rewards provide additional usage allowances and benefits, not access to otherwise locked basic education features.

Do not introduce subscription or payment functionality.

---

7. ADMINISTRATION SYSTEM

Create a secure central administration environment.

The administrator must be able to manage:

- Student accounts.
- Institutions.
- Faculties.
- Departments.
- Programmes.
- Courses.
- Academic sessions.
- Academic resource submissions.
- Moderation.
- Community reports.
- Reward definitions.
- Credit transactions.
- Contributor levels.
- AI provider configurations.
- Usage limits.
- Background processing.
- Storage usage.
- Platform announcements.
- Feature flags.
- System health.
- Audit logs.

Implement role-based access control.

Suggested roles:

- Super Administrator.
- Academic Moderator.
- Resource Reviewer.
- Community Moderator.
- Support Administrator.

Do not give all administrators unrestricted database access.

Require audit logs for sensitive administrative actions.

An institutional administration model can be introduced later without compromising the central platform.

---

8. TECHNICAL STACK

Use the following as the preferred architecture.

Mobile

- React Native.
- Expo.
- TypeScript.
- Expo Router.
- SQLite.
- TanStack Query.
- Zustand.
- React Hook Form.
- Zod.
- Expo Notifications.
- Expo Audio.
- Expo FileSystem.
- SecureStore.

Web application

- Next.js App Router.
- TypeScript.
- Tailwind CSS.
- Shared design tokens.
- Responsive component system.
- Server and client components used appropriately.

Landing website

- Next.js.
- TypeScript.
- Tailwind CSS.
- SEO optimisation.
- Performance optimisation.
- Accessible components.

Backend

Use a modular monolith initially.

Preferred technologies:

- Next.js server endpoints or a dedicated TypeScript API service.
- Drizzle ORM.
- Zod.
- Background worker infrastructure.
- Shared API contracts.

Keep the backend independent of the mobile and web presentation layers.

Database

Use Neon PostgreSQL initially.

Support:

- Users.
- Academic profiles.
- Institutions.
- Faculties.
- Departments.
- Programmes.
- Sessions.
- Semesters.
- Courses.
- Student course registrations.
- Topics.
- Lectures.
- Transcripts.
- Documents.
- Document chunks.
- Embeddings.
- Conversations.
- Messages.
- Flashcard decks.
- Flashcards.
- Quizzes.
- Attempts.
- Study tasks.
- Study sessions.
- Contributions.
- Resource reviews.
- Credits.
- Reward transactions.
- Reward redemptions.
- Notifications.
- Community groups.
- Posts.
- Reports.
- Audit logs.

Use migrations and indexes properly.

Use pgvector where supported for semantic retrieval.

Storage

Use Cloudflare R2 for private document and audio storage.

Do not store large binary files directly in PostgreSQL.

Use private object storage and short-lived signed URLs.

Authentication

Use Better Auth or another suitable authentication system after verifying compatibility with the selected mobile and web architecture.

Support:

- Email and password.
- Google sign-in.
- Verification.
- Recovery.
- Session management.
- Account deletion.

Never store sensitive credentials in plaintext.

---

9. AI INFRASTRUCTURE

Build a model-independent AI gateway.

Do not hardcode one provider throughout the application.

Create a provider abstraction that supports:

- Chat completion.
- Structured output.
- Embeddings.
- Transcription.
- OCR integration.
- Text summarisation.
- Question generation.

Provider selection must be configurable through environment variables and secure administrative configuration.

Support open-source models and free hosted allocations where practical.

Never assume that a free provider offers unlimited requests.

Implement graceful provider fallback only where the alternative is compatible with the task and its quality requirements.

Do not silently downgrade transcription or academic accuracy.

RAG

Implement retrieval-augmented generation.

Pipeline:

1. Extract text.
2. Split into meaningful chunks.
3. Attach source metadata.
4. Generate embeddings.
5. Store vectors.
6. Retrieve relevant chunks.
7. Filter by user permissions and academic context.
8. Generate answers.
9. Attach source citations.
10. Log processing metadata without unnecessarily retaining sensitive prompt content.

The retrieval layer must enforce access controls before context reaches an AI model.

Uploaded documents are untrusted input.

---

10. PERFORMANCE, LOAD BALANCING AND SCALABILITY

Build an architecture that can grow without unnecessary complexity.

Do not introduce Kubernetes, microservices or expensive infrastructure merely to make the project appear enterprise-grade.

Use a modular architecture with clear scaling boundaries.

API performance

Implement:

- Request validation.
- Rate limiting.
- Request timeouts.
- Pagination.
- Efficient queries.
- Database connection pooling.
- Proper indexing.
- Response compression where supported.
- Structured error responses.
- Idempotency for sensitive operations.
- Request correlation IDs.

Caching architecture

Use multiple cache layers.

Client cache

Android:

- TanStack Query.
- SQLite.
- Cached academic metadata.
- Cached course resources.
- Downloaded documents.
- Local revision progress.

Web:

- TanStack Query.
- Browser storage only for appropriate non-sensitive cache data.
- Server-rendered caching for public content.

Server cache

Use Redis-compatible caching only where it provides measurable value and the selected provider supports the deployment environment.

Cache:

- Institution catalogues.
- Course catalogues.
- Public resource metadata.
- Public landing content.
- Frequently requested non-sensitive reference data.

Never publicly cache private student documents or AI conversations.

CDN

Use Cloudflare CDN for:

- Landing website static assets.
- Public images.
- Brand assets.
- Approved public resources.

Use private storage access controls for personal files.

Cache invalidation

Implement:

- Versioned cache keys.
- TTL policies.
- Explicit invalidation after updates.
- Cache bypass for sensitive information.
- Safe handling of stale content.

Load balancing

Design the backend to support horizontal scaling.

Use a managed load balancer or hosting-provider routing when the selected deployment platform supports multiple instances.

Make application servers stateless.

Store sessions and durable job state outside individual application instances.

Support:

- Health checks.
- Graceful shutdown.
- Request distribution.
- Connection management.
- Background job isolation.
- Worker scaling.

Do not pretend that serverless deployments require a manually configured load balancer.

Use the infrastructure platform's native scaling capabilities where appropriate.

Background jobs

Use a durable queue for:

- Audio transcription.
- Document processing.
- OCR.
- Embedding generation.
- Large AI tasks.
- Bulk academic resource imports.
- Notification delivery.
- Analytics aggregation.

Implement:

- Retry policies.
- Exponential backoff.
- Dead-letter handling.
- Job timeouts.
- Idempotency.
- Processing status.
- Failure alerts.

A failed job must not silently destroy uploaded files.

Database performance

Implement:

- Connection pooling.
- Appropriate indexes.
- Query optimisation.
- Pagination.
- Transaction boundaries.
- Database migration safety.
- Backup and restoration procedures.

Avoid N+1 queries.

Observability

Implement:

- Structured application logs.
- Error monitoring.
- Performance monitoring.
- API latency tracking.
- Background job monitoring.
- Database health monitoring.
- Storage usage monitoring.
- AI usage monitoring.
- Infrastructure alerts.

Use privacy-aware monitoring.

Never log passwords, access tokens or full sensitive academic documents.

---

11. OFFLINE-FIRST EXPERIENCE

This is particularly important for Nigerian students.

The application must remain useful when internet access is unavailable.

Support offline access to:

- Downloaded PDFs.
- Saved lecture notes.
- Previously generated summaries.
- Flashcards.
- Available quizzes.
- Cached course information.
- Study plans.
- Saved transcripts.

Use SQLite for local structured data.

Implement a reliable synchronisation engine.

Requirements:

- Local write queue.
- Retry mechanism.
- Conflict resolution.
- Version tracking.
- Sync status indicators.
- Network recovery.
- Safe file synchronisation.

Define which operations require an active internet connection.

AI generation and remote transcription may require connectivity unless a compatible local model is available.

Do not pretend offline AI capabilities exist when they do not.

---

12. SECURITY AND PRIVACY

Implement security from the beginning.

Requirements:

- Secure authentication.
- Role-based authorisation.
- Per-user resource ownership.
- Server-side access checks.
- Encrypted transport.
- Private storage.
- Signed download URLs.
- File validation.
- Malware checks.
- Rate limiting.
- CSRF protection where applicable.
- Secure CORS configuration.
- Input validation.
- SQL injection prevention.
- Prompt injection protection.
- Audit logs.
- Account deletion.
- Data export.
- Backup and recovery.

Public source code must not expose production secrets.

AI integrations must follow data minimisation principles.

Make data retention and AI provider policies transparent.

Students must control whether their private resources can be contributed to the public academic library.

Never automatically publish private lecture recordings.

---

13. WEB AND ANDROID FEATURE PARITY

Maintain a feature compatibility matrix.

Feature| Android| Web
Authentication| Yes| Yes
Academic profile| Yes| Yes
Courses| Yes| Yes
Academic library| Yes| Yes
Document upload| Yes| Yes
AI Tutor| Yes| Yes
RAG citations| Yes| Yes
Lecture recording| Yes| Where supported
Audio upload| Yes| Yes
Transcript editing| Yes| Yes
Flashcards| Yes| Yes
Quizzes| Yes| Yes
Mock exams| Yes| Yes
Study planner| Yes| Yes
Analytics| Yes| Yes
Community| Yes| Yes
Contributions| Yes| Yes
Notely Credits| Yes| Yes
Rewards| Yes| Yes
Administration| Responsive access| Full administration

Differences should exist only where platform capabilities genuinely differ.

Document those differences.

---

14. DEVELOPMENT WORKFLOW

Use a controlled implementation process.

Phase 0 — Repository and product foundation

- Inspect the available development environment.
- Verify GitHub access.
- Create or configure the public repository.
- Establish the monorepo.
- Configure package management.
- Create development documentation.
- Establish design tokens.
- Define architecture.
- Configure environment variables.
- Establish GitHub Actions.

Do not expose secrets in commits.

Phase 1 — Brand and design system

- Design original logo.
- Create icon assets.
- Create splash assets.
- Establish typography.
- Create light and dark themes.
- Implement reusable components.
- Design the Android navigation.
- Design the web navigation.
- Design the landing website.

Phase 2 — Backend and database

- Authentication.
- Database schema.
- Migrations.
- Academic data models.
- API contracts.
- Storage integration.
- Authorisation.
- Audit logging.

Phase 3 — Android application

Build the complete core Android experience.

Prioritise:

- Onboarding.
- Academic profile.
- Dashboard.
- Courses.
- Library.
- File uploads.
- Offline storage.
- Settings.

Phase 4 — AI and lecture intelligence

Implement:

- AI gateway.
- Document extraction.
- RAG.
- AI Tutor.
- Lecture recording.
- Transcription.
- Academic extraction.
- Note generation.

Phase 5 — Revision and productivity

Implement:

- Flashcards.
- Quizzes.
- Mock examinations.
- Study planner.
- Notifications.
- Analytics.

Phase 6 — Contribution ecosystem

Implement:

- Academic contributions.
- Verification.
- Moderation.
- Notely Credits.
- Reward redemption.
- Contributor reputation.
- Community resources.

Phase 7 — Full web application

Implement:

- Shared authentication.
- Dashboard.
- Courses.
- Library.
- AI Tutor.
- Lecture management.
- Revision.
- Planner.
- Analytics.
- Community.
- Rewards.
- Account management.

Phase 8 — Landing website

Implement the complete marketing website.

Verify all links, metadata, responsive layouts and download destinations.

Phase 9 — Administration

Implement secure administrative interfaces and operational tools.

Phase 10 — Testing and optimisation

Perform:

- Unit testing.
- Integration testing.
- API testing.
- Database testing.
- Android device testing.
- Web browser testing.
- Offline testing.
- Synchronisation testing.
- Accessibility testing.
- Security testing.
- Performance testing.
- Background job testing.

Phase 11 — Release

Prepare:

- Android release build.
- Application signing configuration.
- Release notes.
- Store assets.
- Privacy policy.
- Terms of service.
- Deployment documentation.
- Web production deployment.
- Landing website deployment.
- Monitoring and backups.

Never publish a release build using development secrets.

---

15. QUALITY ASSURANCE

Every major feature must have a defined acceptance test.

Examples:

Authentication

A new student can register, verify an email, log in and retain a valid session after restarting the application.

Course management

A student can create a course, add topics and retrieve it after signing in on another device.

Document processing

An uploaded PDF is stored privately, processed asynchronously and searchable by its owner.

AI Tutor

A question about a document retrieves relevant content and returns accurate source references.

Lecture recording

A student can record, save, upload, transcribe and edit a lecture without losing the original recording.

Revision

A student can complete a quiz and retrieve the result later.

Contributions

A student can submit a resource, receive a review decision and earn credits only after approval.

Rewards

Credits are deducted exactly once when a valid redemption is completed.

Offline

Downloaded materials remain accessible without internet and synchronise safely when connectivity returns.

Cross-platform

Changes made through the web application become available on Android after synchronisation and vice versa.

Security

One student cannot access another student's private resources by changing IDs or URLs.

Landing website

Every navigation link, CTA, responsive layout and public metadata entry works correctly.

---

16. GITHUB AND OPEN-SOURCE OPERATIONS

Create an open-source development workflow.

Use:

- Conventional Commits.
- Feature branches.
- Pull requests.
- Required CI checks.
- Code review.
- Dependency scanning.
- Automated formatting.
- Type checking.
- Release tagging.
- Changelogs.

Suggested branch strategy:

- main: stable production-ready code.
- develop: integration branch if needed.
- feature/*: feature development.
- fix/*: bug fixes.
- release/*: release preparation.

Do not commit directly to main for normal feature work.

Keep documentation current.

Include clear instructions for external contributors to run:

- Android locally.
- Web locally.
- Landing website locally.
- Backend locally.
- Database migrations.
- Background workers.

Create sample academic data for local development without using real students' private information.

---

17. PERFORMANCE TARGETS

Establish measurable performance budgets.

Initial targets:

- Smooth navigation on supported Android devices.
- Fast first meaningful screen rendering.
- Responsive web interactions.
- Minimal unnecessary network requests.
- Efficient document loading.
- Paginated resource collections.
- Optimised image assets.
- Lazy loading for large web sections.
- Controlled background processing.
- No unbounded memory growth.
- Graceful handling of poor network connections.

Measure performance on actual low- and mid-range Android devices.

Do not optimise based solely on a developer's high-end phone.

---

18. INITIAL RELEASE SCOPE

The first public release should prioritise a complete, reliable academic workflow.

Include:

1. Registration and onboarding.
2. Academic profile.
3. Course management.
4. Smart Academic Library.
5. Document processing.
6. AI Tutor with source citations.
7. Lecture recording and transcription.
8. Academic note generation.
9. Flashcards.
10. MCQ and theory practice.
11. Basic examination preparation.
12. Study planner.
13. Offline access.
14. Academic dashboard.
15. Contribution submission.
16. Notely Credits.
17. Reward redemption.
18. Full web application.
19. Public landing website.

Advanced community functionality, complex institutional administration and sophisticated analytics may be expanded after the first release.

Do not launch unfinished modules simply to meet a feature count.

---

19. DEFINITION OF DONE

The project is not complete merely because the code compiles.

A feature is complete only when:

- Its interface is implemented.
- Its backend logic works.
- Data persists correctly.
- Access controls work.
- Loading states work.
- Empty states work.
- Error states work.
- Validation works.
- Tests pass.
- Documentation exists.
- Its Android implementation works where required.
- Its web implementation works where required.
- Its security implications are addressed.

The final release must include:

- Public GitHub repository.
- Complete Android project.
- Complete web application.
- Complete landing website.
- Backend implementation.
- Database migrations.
- AI provider abstraction.
- Contribution and reward engine.
- Original brand identity.
- Android launcher icon.
- Native splash screen.
- Light and dark themes.
- CI/CD workflows.
- Deployment configuration.
- Environment variable documentation.
- Test suite.
- Security documentation.
- User documentation.
- Architecture documentation.

---

20. EXECUTION RULES FOR THE AI CODING AGENT

1. Inspect the existing repository before changing anything.
2. Preserve valid existing work.
3. Never overwrite working features without understanding their dependencies.
4. Do not invent integrations or claim they are connected when they are not.
5. Do not use fake API responses in production functionality.
6. Do not leave primary buttons without working actions.
7. Do not use placeholder screens as completed modules.
8. Do not duplicate business logic unnecessarily.
9. Do not hardcode credentials.
10. Do not make the landing website the primary development focus.
11. Prioritise the Android application.
12. Build the shared backend early.
13. Build the web application using the same backend.
14. Ensure that all three products share the same data model.
15. Keep the public repository safe.
16. Test every major phase.
17. Commit completed phases.
18. Maintain a clear implementation progress report.
19. Identify blocked integrations honestly.
20. Never sacrifice data security or academic accuracy to ship faster.

REQUIRED WORKING METHOD

Before implementation:

- Inspect GitHub access.
- Inspect repository state.
- Check available cloud services.
- Identify the available AI tools.
- Verify development environment constraints.
- Identify free-tier limitations.
- Create an architecture decision record.
- Create a detailed implementation checklist.

Then begin implementation.

Work in small, verifiable milestones.

After every milestone, report:

- What was implemented.
- Files created or modified.
- Tests performed.
- Test results.
- Remaining issues.
- Next milestone.

Do not stop after generating documentation.

Do not request unnecessary confirmation between ordinary implementation tasks.

If a genuinely essential external credential, account connection, deployment permission or product decision is missing, identify it clearly and continue with independent work wherever possible.

FINAL PRODUCT PRINCIPLE

Dr Notely must become more than an AI study assistant.

It must be a complete academic ecosystem in which:

- Students organise their academic lives.
- AI helps them understand what they learn.
- Lectures become structured knowledge.
- Revision becomes intelligent and measurable.
- Academic resources become searchable and reusable.
- Students contribute to a shared knowledge bank.
- Quality contributions earn meaningful rewards.
- The platform remains accessible without payment.
- The Android and web experiences work together.
- The public open-source community can improve the product.

**Build Dr Notely as a serious, sustainable, open-source academic technology platform.

Your priority is not to produce the largest number of screens.

Your priority is to build the most coherent, useful and dependable student academic experience possible.**
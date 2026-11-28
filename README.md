# Luân Bùi (Lucas) - luanbt21

## Software Engineer

## Contacts

[![Gmail Badge](https://img.shields.io/badge/-Gmail-c14438?style=flat-square&logo=Gmail&logoColor=white&link=mailto:luanbt21@gmail.com)](mailto:luanbt21@gmail.com) [![Phone Badge](https://img.shields.io/badge/-Phone-007ACC?style=flat-square&logo=Phone&logoColor=white&link=tel:0966006367)](tel:0966006367) [![Github Badge](https://img.shields.io/badge/-Github-000?style=flat-square&logo=Github&logoColor=white&link=https://github.com/luanbt21)](https://github.com/luanbt21)

📍 **Hanoi, Vietnam**

## Summary

Software Engineer with 4+ years building production backend systems in **Node.js/TypeScript** and **Go**, including high-concurrency, event-driven services (Kafka, NATS, SQS) on Kubernetes and AWS. Has built LLM features and uses AI agents in daily development. Led 3-person backend teams at two companies, owning architecture, estimation and cloud-cost decisions. Handles production incidents by reviewing logs and traces, finding the root cause and fixing it at the source instead of patching symptoms. Working toward a Solution Architect role.

## Skills

| Category                 | Technologies                                                                                                                                                                                                                                                                                                                                                            |
| :----------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Languages**            | [TypeScript](https://www.typescriptlang.org/), [Go](https://go.dev/), [Rust](https://www.rust-lang.org/), [Python](https://www.python.org/)                                                                                                                                                                                                                             |
| **Backend & Frameworks** | [Node.js](https://nodejs.org/), [NestJS](https://nestjs.com/), [HonoJS](https://hono.dev/), [Bun](https://bun.sh/), [Gin](https://gin-gonic.com/), [Echo](https://echo.labstack.com/), [SvelteKit](https://svelte.dev/docs/kit), [FastAPI](https://fastapi.tiangolo.com/), REST API design, microservices, event-driven architecture                                    |
| **Data & messaging**     | [PostgreSQL (schema design, indexing)](https://www.postgresql.org/), [Redis](https://redis.io/), [Kafka](https://kafka.apache.org/), [NATS](https://nats.io/), [AWS SQS](https://aws.amazon.com/sqs/), [DynamoDB](https://aws.amazon.com/dynamodb/), [MongoDB](https://www.mongodb.com/), [Prisma](https://www.prisma.io/), [TypeORM](https://typeorm.io/)              |
| **Cloud & DevOps**       | [Docker](https://www.docker.com/), [Docker Compose](https://docs.docker.com/compose/), [Kubernetes](https://kubernetes.io/), [Helm](https://helm.sh/), [GitHub Actions](https://github.com/features/actions), [Jenkins](https://www.jenkins.io/), [AWS](https://aws.amazon.com/), [AWS Lambda](https://aws.amazon.com/lambda/), [Amazon S3](https://aws.amazon.com/s3/) |
| **Reliability**          | [DataDog](https://www.datadoghq.com/), [OpenTelemetry](https://opentelemetry.io/), structured logging, root-cause analysis, health checks, rolling updates, TDD (unit/E2E)                                                                                                                                                                                              |
| **Leadership**           | Technical estimation, cloud-cost evaluation, code review, Clean Architecture, AI-agent development workflow, LLM integration                                                                                                                                                                                                                                            |

## Work Experience

### [LYRAX TECHNOLOGY JSC](https://www.lyraxgroup.com/)

**Full Stack Engineer (Team Lead)**  
_May 2026 – Present_ · Highlight project: [Sport Analysis Platform](#sport-analysis-platform)

- Designed a serverless architecture on AWS (Lambda, S3, SQS, DynamoDB) and estimated build effort and monthly cloud cost before development, choosing pay-per-use services so cost grows only with the number of matches processed.
- Led 3 developers: split work into tasks, reviewed every pull request and reported milestones to stakeholders.
- Set up the Python toolchain (uv, ruff) and an AI-agent workflow for spec analysis, code generation and tests, so lint, format and test checks run on every commit.

### [SWANTECH TECHNOLOGY JSC](https://swantech.vn/)

**Backend Engineer (Team Lead)**  
_Mar 2025 – May 2026_ · Highlight project: [Academy School Management](#academy-school-management)

- Designed a TypeScript monorepo (Turborepo, pnpm, Bun, HonoJS, Prisma) with shared types across 4 core services (training management, question bank, student portal, records management) and several satellite services, so API contract changes fail at compile time instead of in production.
- Designed a PostgreSQL schema of ~200 tables (core entities and relations) with Prisma, adding indexes on the main query paths.
- Turned academic processes into technical specs with Product Owners and led a 3-person team to deliver them on schedule.

### SONG PHAN TECHNOLOGY JSC

**Full Stack Engineer**  
_Nov 2023 – Feb 2025_

- Built REST APIs in NestJS and Go (Gin) with request-context middleware that traces every request end to end.
- Built a Kafka-based event pipeline that tracks goods movement and stock levels in real time across multiple warehouses.
- Introduced TDD and kept unit/E2E coverage above 80% on core modules.
- Built an online exam platform with real-time progress tracking and randomized question sets to prevent cheating.

### [CMC GLOBAL COMPANY LIMITED](https://cmcglobal.com.vn/)

**Backend Developer**  
_Jun 2022 – Oct 2023_ · Highlight project: [Online Payment (Boost Malaysia)](#online-payment-boost-malaysia)

- Rewrote synchronous legacy jobs as Go worker pools, so jobs run in parallel and no longer block API requests.
- Traced production incidents through DataDog and OpenTelemetry to their root cause and fixed them at the source so the same issues did not come back.
- Deployed services to AWS on Kubernetes with Helm and Jenkins, using health checks and rolling updates for zero-downtime releases.

## Highlight Projects

### Sport Analysis Platform

_[Lyrax](#lyrax-technology-jsc) · May 2026 – Present_

Handball video analysis platform that turns events from computer vision, speech-to-text, hotkeys and button maps into statistics, tactical insights and video highlights.

**Stack:** [FastAPI](https://fastapi.tiangolo.com/), [TanStack Router](https://tanstack.com/router), [TanStack Query](https://tanstack.com/query), [AWS Lambda](https://aws.amazon.com/lambda/), [S3](https://aws.amazon.com/s3/), [SQS](https://aws.amazon.com/sqs/), [DynamoDB](https://aws.amazon.com/dynamodb/), [Go](https://go.dev/), [FFmpeg](https://ffmpeg.org/), LLM

- Designed the event ingestion flow (SQS → Lambda → DynamoDB) that merges automatic and manual inputs into one match timeline, queuing bursts during live matches instead of losing events.
- Built statistics, win-rate prediction and LLM-written match summaries shown in interactive charts.
- Built a Go + FFmpeg highlight export service that reads only the needed byte ranges from S3 instead of downloading full match videos.

### Online Payment (Boost Malaysia)

_[CMC Global](#cmc-global-company-limited) · Jul 2022 – Oct 2023_ · [Product page](https://myboost.co/business/boost-merchant-wallet)

Merchant wallet for Malaysian SMEs accepting payments from DuitNow, e-wallets, local banks and Tap-to-Phone.

**Stack:** [Go](https://go.dev/), [Gin](https://gin-gonic.com/), [NestJS](https://nestjs.com/), [PostgreSQL](https://www.postgresql.org/), [Kafka](https://kafka.apache.org/), [AWS](https://aws.amazon.com/), [Kubernetes](https://kubernetes.io/)

- Integrated Paynet (DuitNow) and Gkash gateways so merchants accept payments from other wallets and local banks through one payment link.

### Academy School Management

_[Swantech](#swantech-technology-jsc) · Mar 2025 – May 2026_

Modular platform for universities and academies covering lecturers, students, training, research and equipment; each school deploys only the modules it needs.

**Stack:** [TypeScript](https://www.typescriptlang.org/), [HonoJS](https://hono.dev/), [Next.js](https://nextjs.org/), [Prisma](https://www.prisma.io/), [PostgreSQL](https://www.postgresql.org/), [Redis](https://redis.io/), [Kafka](https://kafka.apache.org/)

- Built a graduation-audit rules engine that checks credits and requirements automatically, replacing manual review by academic staff.
- Designed a modular RBAC system covering lecturers, students and admins across all modules.

### Order Image Processing Service

_Freelance · Aug 2025 – Oct 2025_

Backend that receives image orders, validates and processes images, and updates order status.

**Stack:** [Rust](https://www.rust-lang.org/), [NATS](https://nats.io/)

- Built a Rust pipeline for concurrent upload, resize and watermarking with low, steady memory use under concurrent load.
- Queued jobs through NATS so peak order volumes are buffered instead of dropped.

## Career Goal: Solution Architect

- **Short term (1 year):** Own end-to-end architecture of a multi-service product, document decisions as ADRs, earn AWS Solutions Architect – Associate.
- **Mid term (2–3 years):** Lead cross-team design reviews and trade-offs on cost, scalability and security; earn AWS Solutions Architect – Professional.
- **Long term:** Work as a Solution Architect, turning business requirements into system and cloud designs across teams.

## Education

**National Economics University (NEU) - Hanoi, Vietnam**  
_2019 – 2023_  
**Major:** Information Technology  
**GPA:** 3.3/4.0

## Certifications

- **Aptis B2 (CEFR)** - British Council _(May 2023)_: comfortable reading technical docs and working with international clients
- **Back End Development and APIs** - FreeCodeCamp _(Sep 2021)_
- **JavaScript Algorithms and Data Structures** - FreeCodeCamp _(Sep 2021)_

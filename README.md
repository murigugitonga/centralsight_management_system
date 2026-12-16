# CentralSight Site Operations & Risk Management Platform

A multi-tenant, offline-first Progressive Web App and distributed microservice ecosystem engineered for the **Affordable Housing Programme (AHP)**. Designed to transition regional construction monitoring from manual post-construction snagging into real-time, AI-audited issue mitigation across the **Client–Consultant–Contractor** project triangle.

---

## System Architecture

This platform enforces a zero-circular-dependency, decoupled architecture:

1. **Frontend PWA (`client/`):** React + Vite + TailwindCSS with IndexedDB (`Dexie.js`) offline queuing, client-side JPEG compression (~95% size reduction), and WebAuthn biometric binding.
2. **Security Gateway (`gateway/`):** Stateless Node.js + Express REST API enforcing JWT Row-Level Security (RLS) query scoping, role-based state transitions, and S3/R2 Presigned URL generation.
3. **AI Inference Engine (`ai-engine/`):** Isolated Python + FastAPI microservice utilizing an asynchronous _Write-Acknowledge-Process_ pattern, XML prompt-injection sandboxing, and Pydantic v2 structured LLM outputs.
4. **Data & Caching Layer (`database/`):** PostgreSQL 16 with strict relational tenancy boundaries and Redis for deterministic semantic caching.
5. **Cloud Orchestration (`k8s/`):** Kubernetes manifests featuring NGINX Ingress routing, internal-only `ClusterIP` isolation for AI/DB pods, and Horizontal Pod Autoscaling (HPA).

---

## Project Execution Roadmap & Checklist

### Stage 1: Repository Scaffolding & Infrastructure Blueprints

- [x] Define Master Component Dependency Map & UML Entity Hierarchy
- [x] Initialize Monorepo directory structure (`client`, `gateway`, `ai-engine`, `database`, `k8s`)
- [ ] Write `docker-compose.yml` and service `Dockerfile`s (for cloud/Codespaces execution)
- [ ] Write Kubernetes base manifests (`k8s/base/*.yaml`) and GitHub Actions CI pipeline

### Stage 2: Offline-First Frontend PWA (`client/`)

- [ ] Initialize React + Vite + TailwindCSS workspace
- [ ] Configure PWA `manifest.json` and Service Worker (`sw.js`) for offline asset caching
- [ ] Implement `Dexie.js` (IndexedDB) local issue queue & `navigator.onLine` background sync hook
- [ ] Build client-side Canvas image compression utility (target: `< 300KB` JPEG)
- [ ] Build Role-Based Dashboards:
  - [ ] **Client View (State Dept):** Global regional analytics, contractor compliance, and severity heatmaps
  - [ ] **Consultant View:** Site audit queue and `Pending_Review` -> `Closed` verification workflow
  - [ ] **Contractor View:** Siloed block task matrix and `Logged` -> `Pending_Review` submission flow
- [ ] Wire local Mock API adapter for zero-backend UI testing

### Stage 3: Database Schema & Security Gateway (`database/` & `gateway/`) — _Cloud Phase_

- [ ] Author `database/init.sql` (Enums, Organizations, Sites, Users, Issues, Audit Logs)
- [ ] Author `database/seed.sql` with Central Region test sites and agencies
- [ ] Build Node.js Express server with Helmet, CORS, and rate limiting
- [ ] Implement JWT authentication + WebAuthn biometric device registration/verification
- [ ] Enforce Token-Scoped Query Middleware (`WHERE contractor_id = token.org_id`)
- [ ] Implement S3/Cloudflare R2 5-minute Presigned URL upload endpoint
- [ ] Connect Redis producer queue to dispatch new issues asynchronously to FastAPI

### Stage 4: Asynchronous AI Auditing Microservice (`ai-engine/`) — _Cloud Phase_

- [ ] Configure FastAPI application with Pydantic v2 validation schemas (`AnalyzedIssue`)
- [ ] Build XML semantic boundary wrapper to sanitize raw field text against prompt injection
- [ ] Implement Redis semantic hash cache to prevent duplicate LLM token spend
- [ ] Integrate OpenAI structured output pipeline (1-sentence summary, severity index, category tag)
- [ ] Build secure internal callback/database update handler

### Stage 5: Containerization, Kubernetes & Production Hardening

- [ ] Verify full 5-container stack via `docker-compose up` in GitHub Codespaces
- [ ] Validate Kubernetes manifests against cluster (`kubectl apply --dry-run=client -f k8s/base/`)
- [ ] Configure NGINX Ingress TLS termination and `ClusterIP` network policies
- [ ] Run end-to-end offline-to-online sync stress tests and security audit

---

## Quick Start

Ideal for low-memory environments (`<= 16GB RAM`) without Docker:

```bash
cd client
npm install
npm run dev
```

## Full Stack Startup

```bash
cp .env.example .env
docker-compose up --build
```

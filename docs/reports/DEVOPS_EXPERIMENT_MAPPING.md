# QuickBite DevOps Capstone: 25 Lab Experiments Mapping Guide

This document maps the **QuickBite Cloud-Native Food Ordering & Delivery Platform** implementation directly to all **25 Experiments** outlined in the K.R. Mangalam University DevOps & Automation Lab Curriculum (`ENSP461`).

---

## Experiment Mapping Table

| Exp # | Experiment Title | Primary Tool | QuickBite Project Implementation Component |
| :---: | :--- | :--- | :--- |
| **1** | Setting up version control with Git | Git & GitHub | Isolated Git repository with `.gitignore`, feature branches (`dev`, `feature/*`), and clean commit history. |
| **2** | Implementing a basic Jenkins CI/CD pipeline | Jenkins | Declarative `Jenkinsfile` executing multi-stage build, test, and container packaging. |
| **3** | Automating application deployment with Jenkins | Jenkins & Docker | Automated build triggers pushing versioned images and updating GitOps manifests. |
| **4** | Containerizing an application using Docker | Docker | Multi-stage `backend/Dockerfile` and `frontend/Dockerfile` with minimal Alpine base and non-root users. |
| **5** | Managing Docker containers and images | Docker Engine | Container lifecycle management, image tagging, and inspection (`docker images`, `docker ps`). |
| **6** | Deploying applications with Kubernetes | Kubernetes (k8s) | Declarative manifests: Deployments, Services, ConfigMaps, Secrets, Ingress in `kubernetes/base/`. |
| **7** | Implementing Kubernetes deployment strategies | Kubernetes & Rollouts | Rolling updates (`maxSurge: 1, maxUnavailable: 0`), zero-downtime upgrades, and automated rollback. |
| **8** | Continuous deployment with Kubernetes | Jenkins & ArgoCD | Automated CI pushing image tags to GitOps repo triggering cluster reconciliation. |
| **9** | Configuring infrastructure with Ansible | Ansible | Playbook `ansible/playbooks/site.yml` preparing system packages, directories, and Docker environment. |
| **10** | Automating application configuration with Ansible | Ansible | Templating `.env` configurations, managing secrets, and verifying health probes idempotently. |
| **11** | Implementing Infrastructure as Code with Terraform | Terraform | Terraform module in `terraform/main.tf` provisioning networks, volumes, and container services. |
| **12** | Creating scalable & resilient infra with Terraform | Terraform | Automated multi-container networking with persistent volume bindings and healthcheck policies. |
| **13** | Monitoring application performance with Prometheus | Prometheus & prom-client | Custom application metrics (`/metrics`) exposing request durations, error rates, and orders placed. |
| **14** | Centralized log management | Fluent Bit & Winston | Structured JSON logging with ISO timestamps and request IDs parsed by Fluent Bit into Elasticsearch. |
| **15** | Implementing security measures in CI/CD pipelines | SonarQube & Trivy | Automated static code analysis, quality gates, and container vulnerability scanning (`trivy-scan.sh`). |
| **16** | Feature flags for controlled rollout | Node.js Runtime | `ENABLE_OFFERS` runtime feature flag enabling/disabling promotions dynamically without code rebuild. |
| **17** | Load testing and performance optimization | k6 | Simulated peak dinner rush traffic (`tests/load/k6-load-test.js`) evaluating p95 latency under 100 users. |
| **18** | Automating application tests with Selenium | Selenium WebDriver | End-to-end browser tests (`tests/e2e/quickbite_selenium_test.py`) validating customer checkout & admin updates. |
| **19** | Integrating automated testing in CI/CD pipelines | Jest & Supertest | Automated test stage in Jenkins executing 7 unit & API tests before image packaging. |
| **20** | Blue-green deployment for zero-downtime updates | Kubernetes Services | Switching traffic between service selectors for instant zero-downtime upgrades. |
| **21** | Canary deployment for testing new features | Argo Rollouts | 10% canary traffic step routing (`kubernetes/canary/rollout-backend.yaml`) with analysis and promotion. |
| **22** | Implementing GitOps for application deployments | ArgoCD | Declarative GitOps application manifest (`kubernetes/gitops/argocd-application.yaml`) synchronizing cluster. |
| **23** | Managing secrets and sensitive data securely | Kubernetes Secrets | Ingesting JWT secrets and database credentials via `kubernetes/base/secret.yaml` without hardcoding in Git. |
| **24** | Disaster recovery planning and testing | MongoDB Tools | BSON backup and restoration runbooks (`scripts/backup-mongodb.sh`, `scripts/restore-mongodb.sh`, RPO/RTO). |
| **25** | Creating an end-to-end DevOps integrated project | Full Toolchain | Master Capstone Integration demonstrating Code -> CI -> SecOps -> CD -> K8s -> Monitoring -> DR. |

---

## Detailed Experiment Worksheets

### Experiment 1: Setting up version control with Git
* **Objective:** Initialize Git repository, configure collaborative branching strategy, and enforce `.gitignore` rules.
* **Commands:**
  ```bash
  git init
  git branch -M main
  git add .
  git commit -m "feat: complete initial project baseline"
  git checkout -b feature/cart-checkout
  ```
* **Expected Output:** Clean git repository tracking only application source code, ignoring `node_modules` and `.env`.
* **Actual Result:** Verified. `git status` reports clean working tree across 52 tracked files.

### Experiment 4: Containerizing an application using Docker
* **Objective:** Build small, non-root, multi-stage production Docker containers for frontend and backend.
* **Commands:**
  ```bash
  docker compose build
  docker images | Select-String "biscuit"
  ```
* **Expected Output:** Lightweight container images with built-in healthchecks.
* **Actual Result:** `biscuit-backend` (265MB) and `biscuit-frontend` (94.9MB) built successfully.

### Experiment 13: Monitoring application performance with Prometheus
* **Objective:** Instrument backend API with `prom-client` and scrape custom business metrics.
* **Implementation:**
  * Metrics exposed at `GET /metrics`.
  * Tracked metrics: `http_requests_total`, `http_request_duration_seconds`, `orders_placed_total`, `order_failures_total`, `active_users`, `database_connection_status`.
* **Commands:**
  ```bash
  curl http://localhost:5000/metrics
  ```
* **Actual Result:** Prometheus metrics scraped with custom labels and latency buckets.

### Experiment 21: Canary Deployment with Argo Rollouts
* **Objective:** Route 10% of production traffic to a canary backend revision before full deployment.
* **Implementation:**
  * Configured in `kubernetes/canary/rollout-backend.yaml`.
  * Incremental steps: 10% (pause 2m) -> 25% (pause 3m) -> 50% (pause 2m) -> 100%.

### Experiment 24: Disaster Recovery Planning and Testing
* **Objective:** Perform automated database backup and restore, validating RPO (≤15m) and RTO (≤5m).
* **Commands:**
  ```bash
  bash scripts/backup-mongodb.sh
  bash scripts/restore-mongodb.sh ./backups/mongodb/quickbite_dump_<TIMESTAMP>.tar.gz
  ```
* **Actual Result:** Validated automated BSON archive generation and clean mongorestore.

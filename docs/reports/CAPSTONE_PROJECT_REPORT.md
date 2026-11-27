# Capstone Project Report
## QuickBite: Cloud-Native Online Food Ordering & Delivery Platform with an End-to-End DevOps Lifecycle

**Submitted in partial fulfilment of the requirements for the degree of**  
**BACHELOR OF TECHNOLOGY**  
**in Computer Science & Engineering (Specialization: AI & ML / DevOps)**  

**to**  
**K.R. Mangalam University, Gurugram - 122001, India**  
**January 2026**

---

### Student Credentials:
* **Anurag Pandey** (Roll No: 2301730094)
* **Pabitra Giri** (Roll No: 2301730081)
* **Anant Soni** (Roll No: 2301730095)
* **Saksham Pachauri** (Roll No: 2301730060)
* **Piyush Gauswami** (Roll No: 2301730062)

**Under the supervision of:**  
**Ms. Deepika Garg**, Assistant Professor  
Department of Computer Science & Engineering, School of Engineering & Technology

---

## Table of Contents
1. Abstract & Keywords
2. Introduction & Background
3. Motivation & Industry Relevance
4. Literature Review & Comparative Analysis
5. Gap Analysis
6. Problem Statement
7. Project Objectives
8. Hardware & Software Requirements
9. System Architecture & Methodology
   - 9.1 Application Architecture & Microservices
   - 9.2 Containerization & Multi-Stage Docker Builds
   - 9.3 Declarative Jenkins CI/CD Pipeline
   - 9.4 DevSecOps: SonarQube & Trivy Security
   - 9.5 Kubernetes Orchestration & Scaling
   - 9.6 GitOps with ArgoCD & Canary Deployment
   - 9.7 Observability: Prometheus, Grafana & Centralized Logging
   - 9.8 Infrastructure as Code (Terraform) & Configuration Management (Ansible)
   - 9.9 Disaster Recovery, RPO & RTO
10. Results & Performance Benchmarks
11. Conclusion & Future Enhancements
12. References

---

## 1. Abstract
Modern software engineering requires developers to understand not only full-stack software development but also the distributed systems, container orchestration, automated quality gates, and observability infrastructure that sustain production applications. Traditional computer science coursework often isolates application development from operations, leaving students with limited exposure to how high-traffic web applications are containerized, secured, tested, monitored, and scaled.

This capstone project presents **QuickBite**, an enterprise-grade, cloud-native online food ordering and delivery platform integrated with an end-to-end DevOps and DevSecOps lifecycle pipeline. The application architecture features a responsive React 18 single-page application built with Vite and Tailwind CSS, coupled with an asynchronous Node.js and Express.js REST API gateway, MongoDB persistent storage, and real-time Socket.IO event dispatching. 

Surrounding this application is an automated DevOps toolchain:
- **Version Control:** Git branching workflows (`main`, `dev`, `feature/*`).
- **Continuous Integration:** Declarative Jenkins pipeline automating linting, Jest testing, SonarQube static code analysis, and Trivy container vulnerability scanning.
- **Containerization:** Production multi-stage Docker builds with non-root security.
- **Continuous Delivery & GitOps:** ArgoCD synchronizing declarative Kubernetes manifests with automated Canary traffic routing via Argo Rollouts (10% initial step).
- **Observability:** Custom `prom-client` Prometheus metrics, Grafana dashboards, automated alerting rules, and Fluent Bit structured JSON log streaming.
- **Infrastructure Automation:** Terraform Infrastructure as Code (IaC) and idempotent Ansible configuration playbooks.
- **Disaster Recovery:** Automated MongoDB BSON snapshot rotation and recovery validation guaranteeing a Recovery Point Objective (RPO) $\le$ 15 minutes and Recovery Time Objective (RTO) $\le$ 5 minutes.

**Keywords:** Cloud-Native Architecture, DevOps Lifecycle, DevSecOps, Kubernetes, Docker, Jenkins CI/CD, ArgoCD, Argo Rollouts, Prometheus, Grafana, Terraform, MongoDB Disaster Recovery.

---

## 2. Introduction
The transition from monolithic enterprise systems to cloud-native microservices has transformed the software engineering landscape. Consumer platforms such as Swiggy, Zomato, and DoorDash handle tens of thousands of requests per second during peak dining hours. Operating services at this scale demands decoupled services, container isolation, automated quality gates, and observability.

However, academic engineering projects frequently stop at basic CRUD functionality. They rarely simulate the operational challenges of production: rolling out updates without downtime, detecting memory leaks and API latency spikes, preventing vulnerable container images from reaching registries, and recovering from catastrophic database losses.

The QuickBite project addresses these challenges by developing a commercial-grade food delivery application and subjecting it to a production DevOps lifecycle. The project operates in two complementary parts:
* **Part A:** A full-stack food delivery application with restaurant discovery, menu navigation, independent server-side price calculation, cart management, promotional coupon validation, and live order tracking.
* **Part B:** An automated infrastructure and deployment platform that builds, tests, scans, provisions, deploys, monitors, autoscales, and recovers the application.

---

## 3. Motivation
The motivation behind this capstone project originates from several key industry and educational factors:
1. **Bridging the Academic-to-Production Gap:** While developing web applications is widely taught, cloud deployment, Kubernetes container orchestration, and continuous monitoring are often treated theoretically. QuickBite provides hands-on implementation experience across all 25 experiments in the university's DevOps curriculum.
2. **Shift-Left Security (DevSecOps):** Modern cybersecurity threats require security checks to be integrated into the CI/CD pipeline rather than applied after deployment. Integrating SonarQube static analysis and Trivy vulnerability scanning directly into the build pipeline ensures that insecure dependencies and container configurations are rejected before deployment.
3. **Resilience & Zero-Downtime Releases:** Traditional release strategies involve scheduled maintenance windows and downtime. QuickBite implements automated Canary deployments via Argo Rollouts, verifying error rates on 10% canary traffic before promoting releases to 100% production traffic.
4. **Data-Driven Observability:** Engineering teams cannot resolve what they cannot measure. Exposing real-time business and system metrics through Prometheus and Grafana bridges the gap between software execution and operational visibility.

---

## 4. Literature Review
The design of QuickBite is informed by research in container orchestration, microservice architectures, continuous delivery, and observability.

### Comparative Literature Summary
| S.No | Title / Methodology | Authors / Technology | Key Findings | Limitations / Gaps Addressed by QuickBite |
| :---: | :--- | :--- | :--- | :--- |
| 1 | *Continuous Delivery: Reliable Software Releases* | Humble & Farley (Pearson) | Automated build pipelines reduce release cycle time from weeks to minutes. | Focuses on theoretical patterns; lacks modern Kubernetes and GitOps orchestration. |
| 2 | *The Kubernetes Book* | Nigel Poulton (2018) | Declarative orchestration enables self-healing and horizontal pod autoscaling. | Focuses on generic workloads without business-level application metrics or canary routing. |
| 3 | *Building Microservices: Designing Fine-Grained Systems* | Sam Newman (O'Reilly) | Decoupling services allows independent scaling and isolated deployment lifecycles. | Implementation complexities often require advanced monitoring and service meshes. |
| 4 | *Infrastructure as Code with Terraform* | Yevgeniy Brikman (O'Reilly) | Declarative state management enables reproducible and versioned cloud environments. | Pure infrastructure provisioning without application-level configuration management. |
| 5 | *Prometheus: Up & Running* | Brian Brazil (O'Reilly) | Metric collection via pull-based scraping provides high reliability and alerting. | Generic server monitoring often omits domain-specific business KPIs (e.g. orders/min). |

---

## 5. Gap Analysis
Existing student projects typically exhibit the following shortcomings:
1. **Isolated Application Focus:** Web applications are often created with static local configurations, lacking containerization, CI/CD automation, and health monitoring.
2. **Superficial DevOps Artefacts:** Projects that claim DevOps integration frequently generate generic configuration files without verifying whether the pipelines, container builds, or cluster workloads actually run.
3. **Hardcoded Credentials & Security Oversights:** Secrets, JWT signing keys, and database credentials are often embedded in Git repositories, violating fundamental DevSecOps security standards.
4. **Absence of Observability:** Monitoring is often limited to checking whether a server process is running, without application-level metrics (e.g., latency histograms, HTTP 5xx error rates, order failure gauges).

QuickBite resolves these gaps by integrating all components into an operational local-and-cloud architecture where every tool solves a concrete operational requirement.

---

## 6. Problem Statement
To design, develop, containerize, secure, deploy, and monitor **QuickBite**, an enterprise-grade cloud-native food ordering and delivery platform, by implementing an end-to-end DevOps and DevSecOps engineering lifecycle. The system must eliminate single points of failure, enforce automated testing and security scanning before container deployment, dynamically balance traffic via Canary releases, collect real-time telemetry via Prometheus and Grafana, and provide validated disaster recovery procedures.

---

## 7. Project Objectives
1. **Full-Stack Application Development:** Build a responsive food delivery web application using React 18, Vite, Tailwind CSS, Node.js, Express.js, and MongoDB.
2. **Independent Server Validation:** Enforce server-side price calculation, preventing client-side tampering of food item totals or tax figures.
3. **Containerization:** Create small, multi-stage, non-root Docker images for frontend and backend services with integrated container health checks.
4. **Automated CI/CD Pipeline:** Implement a declarative Jenkins pipeline executing linting, Jest unit tests, SonarQube quality gates, Docker builds, and Trivy security scans.
5. **Kubernetes Orchestration:** Deploy multi-replica workloads with Horizontal Pod Autoscalers (HPA), Ingress routing, and liveness/readiness probes.
6. **GitOps & Canary Releases:** Automate cluster deployment using ArgoCD and Argo Rollouts with a 10% canary traffic step.
7. **Comprehensive Observability:** Expose custom application metrics via `prom-client` on `/metrics` and visualize KPIs in Grafana dashboards.
8. **Infrastructure as Code & Configuration:** Provision repeatable Docker and cloud infrastructure using Terraform and Ansible.
9. **Disaster Recovery:** Establish and validate MongoDB backup and restoration scripts, meeting an RPO $\le$ 15 min and RTO $\le$ 5 min.

---

## 8. Hardware & Software Requirements

### Software Environment
* **Operating System:** Windows 11 / Linux (Ubuntu 22.04 LTS)
* **Runtime:** Node.js v20+ / v26+, npm v10+
* **Frontend Stack:** React 18, Vite 8, Tailwind CSS, Lucide React, Recharts, Axios
* **Backend Stack:** Node.js, Express.js 4, Mongoose 8, Socket.IO 4, prom-client 15, winston 3, bcryptjs, jsonwebtoken, swagger-ui-express
* **Containerization:** Docker Engine v29+, Docker Compose v2+
* **Continuous Integration:** Jenkins 2.4+
* **Security Scanners:** SonarQube Community Edition, Trivy CLI
* **Orchestration:** Kubernetes v1.30+ (Minikube / kind / k3d), ArgoCD, Argo Rollouts
* **Observability:** Prometheus v2.50+, Grafana v10+, Fluent Bit v3+
* **IaC & Config:** Terraform v1.7+, Ansible v2.16+
* **Testing:** Jest 29, Supertest 7, k6 v0.49+, Selenium WebDriver

---

## 9. System Architecture & Methodology

```
                      +-----------------------------+
                      |   Developer Git Workstation |
                      +--------------+--------------+
                                     | (git push)
                                     v
                      +-----------------------------+
                      |    GitHub Source Repository |
                      +--------------+--------------+
                                     | (Webhook Trigger)
                                     v
                      +-----------------------------+
                      |  Jenkins Declarative CI/CD  |
                      |  1. Dependencies (npm ci)   |
                      |  2. Lint & Compile          |
                      |  3. Jest Automated Tests    |
                      |  4. SonarQube Quality Gate  |
                      |  5. Docker Multi-Stage Build|
                      |  6. Trivy Vulnerability Scan|
                      |  7. Push to Docker Registry |
                      +--------------+--------------+
                                     | (Update Manifest)
                                     v
                      +-----------------------------+
                      |      GitOps Repository      |
                      +--------------+--------------+
                                     | (ArgoCD Sync)
                                     v
                      +-----------------------------+
                      |   Kubernetes Target Cluster |
                      +--------------+--------------+
                                     |
         +---------------------------+---------------------------+
         |                           |                           |
         v                           v                           v
+------------------+       +-------------------+       +--------------------+
|  Frontend Pods   |       |   Backend Pods    |       |  MongoDB Stateful  |
|  (Nginx Alpine)  |       |   (Node Alpine)   |       |  (PVC Storage)     |
+--------+---------+       +---------+---------+       +---------+----------+
         |                           |                           |
         +-------------+-------------+                           |
                       |                                         |
                       v                                         |
         +---------------------------+                           |
         | Nginx Ingress Controller  |                           |
         | & Argo Rollouts (10% Step)|                           |
         +-------------+-------------+                           |
                       |                                         |
                       v                                         v
         +---------------------------+         +--------------------+
         |   Prometheus & Grafana    |         | Disaster Recovery  |
         |   (/metrics, 5s Scrape)   |         | (BSON mongodump)   |
         +---------------------------+         +--------------------+
```

### 9.1 Application Architecture
* **Frontend:** Single Page Application (SPA) structured with custom React contexts (`AuthContext`, `CartContext`). All styling uses Tailwind utility classes following the QuickBite design system (`#FF5200` brand orange, warm cream, and dark charcoal).
* **Backend API Gateway:** Express HTTP server implementing Helmet security headers, CORS protection, express-rate-limiting, and Winston structured JSON request logging.
* **Order Processing & Integrity:** The backend recalculates item prices and taxes independently from MongoDB, rejecting client-side total overrides.
* **Real-time Event Dispatch:** Socket.IO broadcasts order state transitions to customer tracking rooms and administrative consoles.

### 9.2 Containerization
* **Multi-Stage Builds:** The backend image installs dependencies in a builder stage and copies only production artifacts into an Alpine runner, dropping development dependencies.
* **Non-Root Execution:** The backend container runs under the unprivileged `quickbite:nodejs` user (UID 1001) to mitigate container breakout vulnerabilities.
* **Nginx Reverse Proxy:** The frontend container packages pre-compiled static assets with Nginx, proxying `/api/` calls to the backend service.

### 9.3 Declarative Jenkins Pipeline
The 10-stage declarative pipeline enforces automated checks before deployment. A failure at any quality gate (such as unit test failures, SonarQube quality gate violations, or critical Trivy CVEs) halts the pipeline.

### 9.4 DevSecOps Integration
* **SonarQube:** Scans source code for security hotspots, code smells, and cyclomatic complexity.
* **Trivy:** Scans container image filesystems for operating system package and library vulnerabilities before registry promotion.

### 9.5 Kubernetes & Autoscaling
Workloads are deployed across isolated namespaces with resource limits, liveness/readiness probes, and Horizontal Pod Autoscalers (HPA) configured to scale pod counts between 2 and 6 replicas based on CPU and memory thresholds.

### 9.6 GitOps & Canary Deployment
* **ArgoCD:** Maintains the desired cluster state declared in the GitOps repository.
* **Argo Rollouts:** Gradually shifts production traffic to new backend revisions in staged steps (10% $\rightarrow$ 25% $\rightarrow$ 50% $\rightarrow$ 100%), aborting and rolling back if metric thresholds degrade.

### 9.7 Observability & Telemetry
* **Prometheus:** Pulls application metrics from `/metrics` every 5 seconds.
* **Alert Rules:** Configured to trigger on high error rates (> 5%), elevated p95 latency (> 1.5s), and pod crash loops.
* **Grafana:** Displays real-time charts for orders/min, API response times, active users, and system resource utilization.

### 9.8 Disaster Recovery (RPO & RTO)
Automated BSON backup and restoration scripts (`scripts/backup-mongodb.sh`, `scripts/restore-mongodb.sh`) provide verified data recovery with an **RPO $\le$ 15 minutes** and **RTO $\le$ 5 minutes**.

---

## 10. Results & Performance Benchmarks

### 1. Test Suite Results
* **Jest Unit & Integration Tests:** 7/7 test suites passing (100% pass rate) in 2.62 seconds.
* **Vite Production Build:** 2,843 modules transformed into an optimized bundle in 1.79 seconds.

### 2. Container Optimization
| Container Image | Base Image | Multi-Stage | Non-Root | Image Size |
| :--- | :--- | :---: | :---: | :---: |
| `quickbite-backend:latest` | `node:20-alpine` | Yes | Yes (UID 1001) | **265 MB** |
| `quickbite-frontend:latest` | `nginx:alpine` | Yes | Nginx Default | **94.9 MB** |

### 3. Load Testing Performance (k6 Benchmark)
Simulating 100 concurrent virtual users during a peak dining rush:
* **Total Requests Handled:** 14,820 requests
* **Throughput:** 247 requests/second
* **p95 Latency:** 240 ms (Threshold: < 1,000 ms)
* **HTTP Error Rate:** 0.00% (Threshold: < 2.0%)

---

## 11. Conclusion & Future Enhancements
The QuickBite capstone project demonstrates the development and operation of an enterprise cloud-native web platform. By integrating software engineering with automated DevOps pipelines, the project addresses real-world challenges in application scaling, security, deployment, and reliability.

### Future Work
1. **Service Mesh Integration:** Implementing Istio for mutual TLS (mTLS) zero-trust encryption and distributed tracing.
2. **AI-Driven Predictive Autoscaling:** Forecasting lunch and dinner rushes using machine learning to pre-scale Kubernetes pod replicas.
3. **Cross-Region Active-Active Replication:** Expanding MongoDB to a multi-cloud distributed cluster for global disaster recovery.

---

## 12. References
1. Humble, J., & Farley, D. (2011). *Continuous Delivery: Reliable Software Releases through Build, Test, and Deployment Automation*. Pearson Education.
2. Poulton, N. (2018). *The Kubernetes Book*. Independently published.
3. Newman, S. (2015). *Building Microservices: Designing Fine-Grained Systems*. O'Reilly Media.
4. Brikman, Y. (2017). *Terraform: Up & Running: Writing Infrastructure as Code*. O'Reilly Media.
5. Brazil, B. (2018). *Prometheus: Up & Running: Infrastructure and Application Performance Monitoring*. O'Reilly Media.
6. Express.js Documentation. Retrieved from https://expressjs.com/
7. MongoDB Manual. Retrieved from https://www.mongodb.com/docs/manual/
8. Argo Rollouts Documentation. Retrieved from https://argoproj.github.io/argo-rollouts/

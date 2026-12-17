# AI-GitOps-K8 — End-to-End Microservices, GitOps, Kubernetes & AIOps Platform

A complete, production-style cloud-native platform demonstrating how a **Next.js + Node.js microservices e-commerce application** is built, containerized, deployed via **CI/CD & GitOps (GitHub Actions + ArgoCD)** onto **AWS EKS** provisioned with **Terraform**, monitored with **Prometheus & Grafana**, and diagnosed by an **AI-powered SRE assistant (Kira)** built on **AWS Bedrock**.

---

## Table of Contents

1. [System Architecture](#system-architecture)
2. [End-to-End Working Flow](#end-to-end-working-flow)
3. [Repository Folder Structure](#repository-folder-structure)
4. [Component-by-Component Breakdown](#component-by-component-breakdown)
   - [1. Boutique Microservices Application](#1-boutique-microservices-application)
   - [2. Terraform Infrastructure (AWS)](#2-terraform-infrastructure-aws)
   - [3. CI Pipeline (GitHub Actions)](#3-ci-pipeline-github-actions)
   - [4. GitOps Continuous Delivery (ArgoCD + Kustomize)](#4-gitops-continuous-delivery-argocd--kustomize)
   - [5. Observability (Prometheus + Grafana)](#5-observability-prometheus--grafana)
   - [6. AIOps Assistant — Kira (AWS Bedrock + Lambda)](#6-aiops-assistant--kira-aws-bedrock--lambda)
5. [Usage & Step-by-Step Setup](#usage--step-by-step-setup)
   - [Option A: Run Locally with Docker Compose](#option-a-run-locally-with-docker-compose)
   - [Option B: Run Frontend in Local Development Mode](#option-b-run-frontend-in-local-development-mode)
   - [Option C: Provision AWS EKS & Deploy via GitOps](#option-c-provision-aws-eks--deploy-via-gitops)
   - [Option D: Run the AIOps Assistant (Kira)](#option-d-run-the-aiops-assistant-kira)

---

## System Architecture

```mermaid
flowchart LR
    Dev["Developer Push (uat)"] --> GHA["GitHub Actions CI (.github/workflows/ci.yml)"]
    GHA -->|"Build & Push Images"| ECR["Amazon ECR"]
    GHA -->|"Update Image Tags"| GitOps["gitops/k8s/*.yml"]
    GitOps -->|"Sync Manifests"| Argo["ArgoCD (EKS)"]
    Argo -->|"Deploy"| EKS["Amazon EKS (namespace: boutique)"]

    subgraph EKS["Amazon EKS Cluster"]
        FE["Next.js Frontend (:3000)"] --> GW["API Gateway (:3001)"]
        GW --> Auth["auth"]
        GW --> Prod["product-service"]
        GW --> Ord["orders / order-service"]
        GW --> Usr["user-service"]
        Auth & Prod & Ord & Usr --> DB["PostgreSQL StatefulSet (:5432)"]
        Prom["Prometheus (:9090)"] -->|"Scrape Metrics"| GW
        Graf["Grafana (:3007)"] -->|"Query"| Prom
    end

    subgraph AIOps["AIOps Assistant (Kira)"]
        UI["Streamlit UI (app.py)"] --> Bedrock["AWS Bedrock Agent"]
        Bedrock --> L1["Lambda: fetch_logs (CloudWatch)"]
        Bedrock --> L2["Lambda: fetch_metrics (Prometheus)"]
        Bedrock --> L3["Lambda: fetch_health (EKS)"]
    end
```

---

## End-to-End Working Flow

1. **Infrastructure Provisioning (`projects/Infrastructure/`)**: Terraform creates the AWS VPC, EKS cluster, ECR repositories, and installs ArgoCD into the cluster via Helm.
2. **Application Layer (`projects/boutique-microservices/`)**:
   - Users interact with the **Next.js (App Router)** frontend (`frontend/`) styled with **Tailwind CSS**, **`next-themes`** (dark/light mode), and luxury color gradients.
   - All API requests go through the **API Gateway** (`backend/services/gateway`), which routes traffic to **auth**, **product-service**, **orders / order-service**, and **user-service**, backed by **PostgreSQL**.
3. **Continuous Integration (`.github/workflows/ci.yml`)**:
   - Pushing to the `uat` branch triggers GitHub Actions.
   - It builds Docker images for all 6 backend services + the Next.js frontend, pushes them to **Amazon ECR** tagged with the commit SHA, and updates the image tags inside `gitops/k8s/`.
4. **GitOps Deployment (`gitops/`)**:
   - **ArgoCD** watches the `gitops/` directory via `kustomization.yml` and reconciles the desired Kubernetes state (`namespace: boutique`).
5. **Monitoring & AIOps (`projects/aiops-assistant/`)**:
   - **Prometheus** scrapes service metrics and **Grafana** visualizes them.
   - When an incident occurs, **Kira** (Streamlit + AWS Bedrock Agent) invokes 3 AWS Lambda functions (`fetch_logs`, `fetch_metrics`, `fetch_health`) to inspect CloudWatch logs, Prometheus metrics, and EKS cluster health, returning root-cause analysis and remediation steps.

---

## Repository Folder Structure

```text
AI-GitOps-K8/
├── .github/
│   └── workflows/
│       └── ci.yml                       # GitHub Actions CI: builds & pushes images to ECR, updates gitops/ tags
├── docs/                                # Step-by-step learning guides
│   ├── part1-beginner-concepts.md       # Core DevOps, Docker, Kubernetes & GitOps concepts
│   ├── part2-workflow.md                # CI/CD & GitOps workflow walkthrough
│   ├── part3-demo.md                    # Live demo guide
│   └── part4-aiops.md                   # AIOps & Bedrock Agent deep dive
├── gitops/                              # Kubernetes manifests & ArgoCD config (managed by Kustomize)
│   ├── argo-cd.yml                      # ArgoCD Application resource pointing to gitops/
│   ├── kustomization.yml                # Kustomize entrypoint assembling all K8s resources
│   ├── namespace.yml                    # Creates the 'boutique' namespace
│   ├── secrets.yml                      # Kubernetes secrets for DB & services
│   └── k8s/
│       ├── backend/                     # Deployments/Services for gateway, auth, product, order(s), user & ServiceMonitor
│       ├── database/                    # PostgreSQL StatefulSet, Service, ConfigMap, SQL dump & restore job
│       ├── frontend/                    # Frontend Kubernetes Deployment & Service
│       └── grafana-dashboard.yml        # Grafana dashboard ConfigMap
└── projects/
    ├── Infrastructure/                  # Terraform IaC for AWS
    │   ├── main.tf                      # Calls vpc, eks, ecr, and argocd modules
    │   ├── provider.tf / variables.tf / outputs.tf / terraform.tfvars
    │   └── modules/
    │       ├── vpc/                     # VPC, subnets, routing
    │       ├── eks/                     # Amazon EKS cluster & managed node groups
    │       ├── ecr/                     # Amazon ECR repositories for microservices
    │       └── argocd/                  # ArgoCD Helm installation on EKS
    ├── boutique-microservices/          # Main e-commerce application
    │   ├── docker-compose.yml           # Local multi-container stack (Postgres, services, frontend, Prometheus, Grafana)
    │   ├── health-check.sh              # Script to verify running services
    │   ├── frontend/                    # Next.js (App Router) + Tailwind CSS + next-themes UI
    │   ├── backend/
    │   │   ├── services/                # Microservices: gateway, auth, product-service, order-service, orders, user-service
    │   │   └── shared/                  # Shared backend utilities
    │   ├── database/                    # SQL schemas, seed scripts (boutique_full.sql, quick-seed.sql, setup.sh)
    │   ├── prometheus/                  # Prometheus scrape configuration (prometheus.yml)
    │   └── grafana/                     # Grafana provisioning & dashboards
    ├── aiops-assistant/                 # Kira — AWS Bedrock SRE Assistant
    │   ├── app.py                       # Streamlit chat interface
    │   ├── deploy.sh / setup-iam.sh     # Automated AWS IAM & Lambda deployment scripts
    │   ├── lambda/                      # Lambda handlers: fetch_health, fetch_logs, fetch_metrics
    │   ├── schemas/                     # OpenAPI schemas for Bedrock Agent action groups
    │   └── scripts/                     # Sample data generator
    └── fullstack-cicd-pipeline/         # Supplemental CI/CD foundations & documentation
```

---

## Component-by-Component Breakdown

### 1. Boutique Microservices Application

Located in `projects/boutique-microservices/`:

- **Frontend (`frontend/`)**:
  - Built with **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **`next-themes`** (dark/light mode toggle), and **Lucide Icons**.
  - Key routes under `src/app/`: `/` (Home hero & featured products), `/products` (catalog with search, sort, grid/list view, and filter panel), `/products/[id]` (product detail), `/cart` (shopping cart & summary), `/login`, `/register` (multi-step), `/profile`, and `/orders`.
  - Uses `NEXT_PUBLIC_API_URL` (default `http://localhost:3001/api`) and Next.js `rewrites()` in `next.config.ts` to communicate with the API Gateway.
- **Backend Microservices (`backend/services/`)**:
  - `gateway` — Single entry point routing client requests to downstream services.
  - `auth` — JWT authentication, login, registration, and token refresh.
  - `product-service` — Product catalog, categories, search, and inventory.
  - `order-service` & `orders` — Order creation, order history, and status updates.
  - `user-service` — Customer profiles and account management.
- **Database (`database/`)**:
  - PostgreSQL (`postgres:15-alpine`) initialized with `database/init` and `boutique_full.sql`.

### 2. Terraform Infrastructure (AWS)

Located in `projects/Infrastructure/`:

- `modules/vpc`: Provisions the VPC, subnets, and availability zones.
- `modules/eks`: Provisions the Amazon EKS cluster and worker node groups.
- `modules/ecr`: Creates ECR repositories for each microservice and frontend.
- `modules/argocd`: Deploys ArgoCD into the EKS cluster using the Kubernetes and Helm providers.

### 3. CI Pipeline (GitHub Actions)

Located in `.github/workflows/ci.yml`:

- Triggers on `push` to the `uat` branch.
- **`build-and-push` job**: Uses a matrix strategy across `auth`, `gateway`, `orders`, `order-service`, `product-service`, `user-service`, and `frontend` to build each Dockerfile and push images tagged with `${{ github.sha }}` to Amazon ECR.
- **`update-manifests` job**: Checks out the repository and updates the image tags in `gitops/k8s/` so ArgoCD detects the new release.

### 4. GitOps Continuous Delivery (ArgoCD + Kustomize)

Located in `gitops/`:

- `argo-cd.yml` defines the ArgoCD `Application` (`boutique`) targeting the `gitops/` path and `boutique` namespace.
- `kustomization.yml` bundles the namespace, secrets, PostgreSQL StatefulSet/Service, all 6 backend deployments, the frontend deployment, ServiceMonitor, and Grafana dashboard ConfigMap.

### 5. Observability (Prometheus + Grafana)

- **Local**: Configured via `projects/boutique-microservices/prometheus/prometheus.yml` (`:9090`) and `projects/boutique-microservices/grafana/` (`:3007`).
- **Kubernetes**: Managed via `gitops/k8s/backend/service-monitor.yml` and `gitops/k8s/grafana-dashboard.yml`.

### 6. AIOps Assistant — Kira (AWS Bedrock + Lambda)

Located in `projects/aiops-assistant/`:

- **Streamlit UI (`app.py`)**: Interactive chat interface for SREs to ask about cluster health, failing pods, or error spikes.
- **3 AWS Lambda Functions (`lambda/`)**:
  - `fetch_logs`: Queries Amazon CloudWatch Logs for recent errors.
  - `fetch_metrics`: Queries Prometheus metrics via the EKS LoadBalancer endpoint.
  - `fetch_health`: Describes EKS cluster and node group status.
- **Bedrock Agent Action Groups (`schemas/`)**: JSON schemas defining how the Bedrock Agent invokes each Lambda.

---

## Usage & Step-by-Step Setup

### Option A: Run Locally with Docker Compose

1. Navigate to the application directory:
   ```bash
   cd projects/boutique-microservices
   ```
2. Start all services (PostgreSQL, backend microservices, Next.js frontend, Prometheus, and Grafana):
   ```bash
   docker compose up -d --build
   ```
   > **Note:** If port `5432` is already in use on your host by a local PostgreSQL instance, update the `postgres` port mapping in `docker-compose.yml` (for example, `"15432:5432"`) or stop the local service.
3. Access the services:
   - **Frontend (Next.js)**: `http://localhost:3000`
   - **API Gateway**: `http://localhost:3001`
   - **Prometheus**: `http://localhost:9090`
   - **Grafana**: `http://localhost:3007` (default credentials: `admin` / `admin`)

### Option B: Run Frontend in Local Development Mode

```bash
cd projects/boutique-microservices/frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. Use the sun/moon toggle in the top navigation bar to switch between light and dark modes.

### Option C: Provision AWS EKS & Deploy via GitOps

1. Provision AWS infrastructure:
   ```bash
   cd projects/Infrastructure
   terraform init
   terraform plan
   terraform apply
   ```
2. Configure `kubectl` for your new EKS cluster and apply the ArgoCD application:
   ```bash
   aws eks update-kubeconfig --name <cluster_name> --region <aws_region>
   kubectl apply -f gitops/argo-cd.yml
   ```
3. Push changes to the `uat` branch to trigger `.github/workflows/ci.yml`, which builds images to ECR and updates `gitops/k8s/` for ArgoCD to sync.

### Option D: Run the AIOps Assistant (Kira)

See [projects/aiops-assistant/README.md](projects/aiops-assistant/README.md) for full instructions, or run:

```bash
cd projects/aiops-assistant
chmod +x setup-iam.sh deploy.sh
./setup-iam.sh
./deploy.sh
pip install -r requirements.txt
streamlit run app.py
```

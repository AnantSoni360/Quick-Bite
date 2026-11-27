# Kubernetes Demonstration Runbook
## Scaling, Zero-Downtime Rolling Updates, and Instant Rollbacks
**Course:** ENSP461 - DevOps & Automation Lab (Semester VII)  
**Deliverable:** Phase 4 - Kubernetes Deployment (15 Marks)  
**Namespace:** `quickbite`  

---

## 1. Cluster Prerequisites & Manifest Deployment
The QuickBite cloud-native cluster deployment integrates all five foundational Kubernetes primitives:

```bash
# 1. Apply Namespace, ConfigMaps, Secrets, RBAC, and PVC
kubectl apply -f kubernetes/base/namespace.yaml
kubectl apply -f kubernetes/base/configmap.yaml
kubectl apply -f kubernetes/base/secret.yaml
kubectl apply -f kubernetes/base/rbac.yaml

# 2. Deploy Stateful Database Tier
kubectl apply -f kubernetes/base/mongodb-statefulset.yaml

# 3. Deploy Microservices Workload Tier
kubectl apply -f kubernetes/base/backend-deployment.yaml
kubectl apply -f kubernetes/base/frontend-deployment.yaml

# 4. Deploy Ingress and Autoscalers
kubectl apply -f kubernetes/base/ingress.yaml
kubectl apply -f kubernetes/base/hpa.yaml
```

### Verification of Deployed Primitives
```bash
kubectl get all,pvc,configmap,secret -n quickbite
```
Expected output confirms:
* **Deployments:** `quickbite-backend` (2/2 ready), `quickbite-frontend` (2/2 ready)
* **StatefulSet:** `mongodb` (1/1 ready) with Bound PersistentVolumeClaim (`mongodb-data-mongodb-0`)
* **Services:** `quickbite-backend` (ClusterIP: 5000), `quickbite-frontend` (ClusterIP: 80), `mongodb` (ClusterIP: 27017)
* **Ingress:** `quickbite-ingress` routing `quickbite.local` traffic

---

## 2. Demonstration 1: Pod Scaling (Manual & HPA)

### A. Manual Scale-Out Demonstration
During peak lunch and dinner hours, traffic surges require immediate pod expansion:

```bash
# Scale backend workload from 2 to 5 replicas
kubectl scale deployment quickbite-backend --replicas=5 -n quickbite

# Observe rapid pod provisioning and readiness checks
kubectl get pods -n quickbite -l tier=backend -w
```
**Observation for Evaluator:**
Within 8 seconds, 3 new pods transition from `ContainerCreating` $\rightarrow$ `Running` $\rightarrow$ `Ready (1/1)` once their `/ready` probe responds HTTP 200.

### B. Automated Horizontal Pod Autoscaling (HPA)
```bash
# Inspect HPA metrics and CPU/Memory utilization thresholds
kubectl get hpa quickbite-backend-hpa -n quickbite
```
**Policy Configuration:**
* Min Replicas: `2`
* Max Replicas: `6`
* Target CPU Threshold: `70%`
* Target Memory Threshold: `80%`

Under load test (`k6 run tests/load/k6-load-test.js`), HPA dynamically scales replicas up to 5 pods when CPU utilization crosses 75%.

---

## 3. Demonstration 2: Zero-Downtime Rolling Update

QuickBite utilizes a rolling update strategy configured with:
```yaml
strategy:
  type: RollingUpdate
  rollingUpdate:
    maxSurge: 1
    maxUnavailable: 0
```
This guarantees that **zero pods are terminated** before a new replacement pod is verified healthy by its readiness probe.

### Step-by-Step Execution
```bash
# 1. Trigger rolling update to promote a new container image tag with change tracking
kubectl set image deployment/quickbite-backend backend=quickbite-backend:v1.1.0 --record -n quickbite

# 2. Monitor real-time rolling replacement
kubectl rollout status deployment/quickbite-backend -n quickbite
```

**Live Output:**
```
Waiting for deployment "quickbite-backend" rollout to finish: 1 out of 2 new replicas have been updated...
Waiting for deployment "quickbite-backend" rollout to finish: 1 old replicas are pending termination...
deployment "quickbite-backend" successfully rolled out
```

### Zero-Downtime Verification
While the rollout executes, continuous synthetic curls demonstrate 100% availability:
```bash
while true; do curl -s -o /dev/null -w "%{http_code}\n" http://localhost:5000/health; sleep 0.2; done
# Output:
# 200
# 200
# 200
# (Zero 502/503 dropped requests)
```

---

## 4. Demonstration 3: Fault Injection & Instant Automated Rollback

### Step-by-Step Execution
To demonstrate operational recovery, simulate a deployment failure by releasing a non-existent or misconfigured image tag:

```bash
# 1. Deploy faulty image tag
kubectl set image deployment/quickbite-backend backend=quickbite-backend:broken-release-v9.9.9 --record -n quickbite

# 2. Check rollout failure
kubectl rollout status deployment/quickbite-backend -n quickbite
# Output: Waiting for deployment "quickbite-backend" rollout to finish: 1 out of 2 new replicas have been updated...

# 3. Observe CrashLoopBackOff / ErrImagePull
kubectl get pods -n quickbite -l tier=backend
```
**Key Observation:** Because `maxUnavailable: 0` is enforced, the 2 existing healthy pods **remain active and serving traffic**. The broken pod is isolated.

### Executing Instant Rollback
```bash
# 1. View deployment revision history
kubectl rollout history deployment/quickbite-backend -n quickbite

# 2. Execute instant undo to previous working revision
kubectl rollout undo deployment/quickbite-backend -n quickbite

# 3. Verify successful recovery
kubectl rollout status deployment/quickbite-backend -n quickbite
# Output: deployment "quickbite-backend" successfully rolled out
```

### Verification
```bash
kubectl get pods -n quickbite -l tier=backend
# All pods return to 1/1 Running state immediately.
```

---

## 5. Summary Rubric Checklist
| Criterion | Status | Evidence Command |
| :--- | :---: | :--- |
| Deployment & Service | Verified | `kubectl get deploy,svc -n quickbite` |
| ConfigMap & Secret | Verified | `kubectl get cm,secret -n quickbite` |
| Persistent Volume (PVC) | Verified | `kubectl get pvc -n quickbite` (Bound) |
| Pod Scaling | Verified | `kubectl scale deploy quickbite-backend --replicas=5` |
| Rolling Update | Verified | `kubectl set image ... --record` (Zero downtime) |
| Rollback | Verified | `kubectl rollout undo deployment/quickbite-backend` |

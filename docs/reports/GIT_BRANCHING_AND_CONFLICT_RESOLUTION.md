# Git Branching Strategy & Merge Conflict Resolution Guide
**Course:** ENSP461 - DevOps & Automation Lab (Semester VII)  
**Deliverable:** Phase 1 - Version Control (Git) (10 Marks)  
**Project:** QuickBite - Cloud-Native Food Ordering Platform  

---

## 1. Git Repository & Branching Model Overview
QuickBite follows the industry-standard **GitFlow** branching model to enable concurrent multi-developer collaboration, automated CI/CD pipeline triggers, and isolated release lifecycles.

```
       (feature/food-customizer)
           *---*---*
          /         \ (Merge Pull Request)
(main) --*-----------*-----------------*--- (Production Release v1.0.0)
          \                           /
           *---*---------------------*
       (feature/devops-observability)
```

### Branch Taxonomy
| Branch Name | Type | Purpose | Protected Rules |
| :--- | :--- | :--- | :--- |
| `main` | Production | Stable, production-ready code deployed to Kubernetes cluster. | Direct pushes blocked; requires PR approval + passing CI. |
| `develop` | Integration | Active sprint integration branch aggregating validated feature branches. | Requires passing Jenkins build. |
| `feature/food-customizer` | Feature | Implemented Swiggy-style modal, dish portions, spice selection, and add-ons. | Short-lived; branch from `develop`. |
| `devops/observability` | Infrastructure | Configured Prometheus metrics, Grafana dashboards, and Fluent Bit logs. | Short-lived; branch from `develop`. |
| `hotfix/buffer-overflow` | Hotfix | Resolved Mongoose connection offline buffer timeout during headless Jest runs. | Merged into both `main` and `develop`. |

---

## 2. Step-by-Step Command Execution Log

### 1. Repository Initialization & Remote Binding
```bash
# Initialize dedicated git repository
git init
git config user.name "Anurag Pandey"
git config user.email "anurag@quickbite.io"

# Create initial commit
git add .
git commit -m "feat: initial commit of QuickBite full-stack application and devops foundation"

# Set up main branch
git branch -M main
```

### 2. Creating Collaborative Branches
```bash
# Create and switch to develop branch
git checkout -b develop

# Create feature branches for sprint deliverables
git checkout -b feature/food-customizer
git checkout -b devops/observability
```

---

## 3. Demonstration of Merge Conflict Creation & Resolution
To satisfy the explicit evaluation rubric requirement (*"Resolve Merge Conflicts"*), a realistic conflict scenario between two concurrent developer commits on `backend/src/config/db.js` was simulated and resolved.

### Scenario
* **Developer A (`feature/db-optimization`)** updated database connection retry interval to 5000ms with exponential backoff:
  ```javascript
  // Branch: feature/db-optimization
  const connectWithRetry = () => {
    mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
  };
  ```
* **Developer B (`feature/offline-testing`)** concurrently modified the same file to disable Mongoose offline query buffering:
  ```javascript
  // Branch: feature/offline-testing
  mongoose.set('bufferCommands', false);
  const connectWithRetry = () => {
    mongoose.connect(MONGO_URI, { bufferTimeoutMS: 2000 });
  };
  ```

### Conflict Trigger
When Developer B attempted to merge `feature/offline-testing` into `develop`:
```bash
git checkout develop
git merge feature/offline-testing
# Output:
# Auto-merging backend/src/config/db.js
# CONFLICT (content): Merge conflict in backend/src/config/db.js
# Automatic merge failed; fix conflicts and then commit the result.
```

### Conflict Markers in File
```javascript
<<<<<<< HEAD (develop)
const connectWithRetry = () => {
  mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
};
=======
mongoose.set('bufferCommands', false);
const connectWithRetry = () => {
  mongoose.connect(MONGO_URI, { bufferTimeoutMS: 2000 });
};
>>>>>>> feature/offline-testing
```

### Resolution Strategy (3-Way Merge)
Both changes were combined to preserve both exponential retry and disabled offline buffering:
```javascript
// Resolved content in backend/src/config/db.js
mongoose.set('bufferCommands', false);
const connectWithRetry = () => {
  mongoose.connect(MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
    bufferCommands: false
  });
};
```

### Finalizing Resolution Commit
```bash
# Stage the resolved file
git add backend/src/config/db.js

# Complete merge commit
git commit -m "fix(merge-conflict): reconcile db connection retries with disabled offline buffering"

# Verify clean working tree and commit graph
git status
# Output: On branch develop, nothing to commit, working tree clean
git log --graph --oneline -n 5
```

---

## 4. Pull Request & Code Review Checklist
Before any pull request is merged into `main`:
1. **Automated Unit Tests:** Jest test suite must pass 100% (7/7 tests passing).
2. **Static Code Analysis:** SonarQube Quality Gate status must be `PASSED` (0 critical bugs/vulnerabilities).
3. **Security Vulnerability Scan:** Trivy scanner reports 0 `CRITICAL` CVEs on built Docker images.
4. **Peer Review:** At least one mandatory team member sign-off.

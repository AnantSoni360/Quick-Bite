#!/usr/bin/env bash
# ==============================================================================
# QuickBite Trivy Container Security Vulnerability Scanner
# Scans backend and frontend Docker images for CVEs, generating structured JSON and table reports.
# ==============================================================================

set -euo pipefail

IMAGE_BACKEND=${1:-"quickbite-backend:latest"}
IMAGE_FRONTEND=${2:-"quickbite-frontend:latest"}
REPORT_DIR="security/trivy/reports"

mkdir -p "${REPORT_DIR}"

echo "=========================================================="
echo " Starting Trivy Security Audit for QuickBite"
echo " Target Images: ${IMAGE_BACKEND}, ${IMAGE_FRONTEND}"
echo " Timestamp: $(date -u +"%Y-%m-%dT%H:%M:%SZ")"
echo "=========================================================="

echo "--> [1/2] Scanning Backend Container Image..."
trivy image \
  --severity HIGH,CRITICAL \
  --format json \
  --output "${REPORT_DIR}/backend-vulnerabilities.json" \
  "${IMAGE_BACKEND}" || true

trivy image \
  --severity HIGH,CRITICAL \
  --format table \
  "${IMAGE_BACKEND}" || true

echo "--> [2/2] Scanning Frontend Container Image..."
trivy image \
  --severity HIGH,CRITICAL \
  --format json \
  --output "${REPORT_DIR}/frontend-vulnerabilities.json" \
  "${IMAGE_FRONTEND}" || true

trivy image \
  --severity HIGH,CRITICAL \
  --format table \
  "${IMAGE_FRONTEND}" || true

echo "=========================================================="
echo " Trivy Scan Completed! Reports stored under: ${REPORT_DIR}"
echo "=========================================================="

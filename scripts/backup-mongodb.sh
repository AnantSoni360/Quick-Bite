#!/usr/bin/env bash
# ==============================================================================
# QuickBite Automated MongoDB Disaster Recovery Backup Script
# Creates compressed BSON dumps using mongodump with timestamped rotation
# ==============================================================================

set -euo pipefail

BACKUP_DIR="${BACKUP_PATH:-./backups/mongodb}"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
TARGET_DIR="${BACKUP_DIR}/quickbite_dump_${TIMESTAMP}"
MONGO_CONTAINER="${MONGO_CONTAINER_NAME:-quickbite-mongodb}"
DB_NAME="quickbite"

mkdir -p "${BACKUP_DIR}"

echo "=========================================================="
echo " Starting QuickBite Database Backup"
echo " Target Database: ${DB_NAME}"
echo " Timestamp: ${TIMESTAMP}"
echo "=========================================================="

if docker ps | grep -q "${MONGO_CONTAINER}"; then
    echo "--> Executing mongodump inside container: ${MONGO_CONTAINER}..."
    docker exec "${MONGO_CONTAINER}" mongodump --db "${DB_NAME}" --out "/tmp/dump_${TIMESTAMP}"
    docker cp "${MONGO_CONTAINER}:/tmp/dump_${TIMESTAMP}/${DB_NAME}" "${TARGET_DIR}"
    docker exec "${MONGO_CONTAINER}" rm -rf "/tmp/dump_${TIMESTAMP}"
else
    echo "--> Executing local mongodump..."
    mongodump --db "${DB_NAME}" --out "${TARGET_DIR}"
fi

# Create compressed tarball
tar -czf "${TARGET_DIR}.tar.gz" -C "${BACKUP_DIR}" "quickbite_dump_${TIMESTAMP}"
rm -rf "${TARGET_DIR}"

echo "=========================================================="
echo " Backup Completed Successfully!"
echo " Archive: ${TARGET_DIR}.tar.gz"
echo " Size: $(du -h "${TARGET_DIR}.tar.gz" | cut -f1)"
echo "=========================================================="

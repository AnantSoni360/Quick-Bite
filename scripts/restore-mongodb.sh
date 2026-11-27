#!/usr/bin/env bash
# ==============================================================================
# QuickBite Automated MongoDB Disaster Recovery Restoration Script
# Restores database from a compressed BSON archive with mongorestore
# ==============================================================================

set -euo pipefail

ARCHIVE_FILE="${1:-}"
MONGO_CONTAINER="${MONGO_CONTAINER_NAME:-quickbite-mongodb}"
DB_NAME="quickbite"

if [ -z "${ARCHIVE_FILE}" ]; then
    echo "Usage: $0 <path_to_backup_archive.tar.gz>"
    exit 1
fi

if [ ! -f "${ARCHIVE_FILE}" ]; then
    echo "Error: Archive file '${ARCHIVE_FILE}' not found."
    exit 1
fi

echo "=========================================================="
echo " Initiating Disaster Recovery Database Restoration"
echo " Target Archive: ${ARCHIVE_FILE}"
echo " Destination DB: ${DB_NAME}"
echo "=========================================================="

TEMP_EXTRACT_DIR="/tmp/quickbite_restore_$(date +%s)"
mkdir -p "${TEMP_EXTRACT_DIR}"
tar -xzf "${ARCHIVE_FILE}" -C "${TEMP_EXTRACT_DIR}"

DUMP_FOLDER=$(find "${TEMP_EXTRACT_DIR}" -type d -name "quickbite" | head -n 1)

if [ -z "${DUMP_FOLDER}" ]; then
    echo "Error: No valid BSON collection dump found in archive."
    rm -rf "${TEMP_EXTRACT_DIR}"
    exit 1
fi

if docker ps | grep -q "${MONGO_CONTAINER}"; then
    echo "--> Copying dump to container ${MONGO_CONTAINER}..."
    docker cp "${DUMP_FOLDER}" "${MONGO_CONTAINER}:/tmp/restore_dump"
    echo "--> Executing mongorestore..."
    docker exec "${MONGO_CONTAINER}" mongorestore --db "${DB_NAME}" --drop "/tmp/restore_dump"
    docker exec "${MONGO_CONTAINER}" rm -rf "/tmp/restore_dump"
else
    echo "--> Executing local mongorestore..."
    mongorestore --db "${DB_NAME}" --drop "${DUMP_FOLDER}"
fi

rm -rf "${TEMP_EXTRACT_DIR}"

echo "=========================================================="
echo " Restoration Completed Successfully! Data Recovered."
echo "=========================================================="

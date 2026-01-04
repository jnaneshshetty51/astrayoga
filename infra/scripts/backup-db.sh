#!/bin/bash
# Database backup script for AstraYoga
# Usage: ./backup-db.sh

BACKUP_DIR="/home/astrayoga/backups"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="astrayoga"
DB_USER="astrayoga_user"

# Create backup directory if it doesn't exist
mkdir -p $BACKUP_DIR

# Create backup
pg_dump -U $DB_USER $DB_NAME > $BACKUP_DIR/astrayoga_$DATE.sql

# Compress backup
gzip $BACKUP_DIR/astrayoga_$DATE.sql

# Keep only last 7 days of backups
find $BACKUP_DIR -name "astrayoga_*.sql.gz" -mtime +7 -delete

echo "Backup completed: astrayoga_$DATE.sql.gz"


#!/bin/bash
# Database migration script for AstraYoga
# Usage: ./migrate.sh [migrate|rollback|status]

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

ACTION=${1:-migrate}

cd "$PROJECT_ROOT/backend"

# Check if .env file exists
if [ ! -f ".env" ]; then
  echo "❌ Error: backend/.env file not found"
  echo "   Please copy backend/.env.example to backend/.env and configure it"
  exit 1
fi

case $ACTION in
  migrate)
    echo "🗄️  Running database migrations..."
    npm run migrate:deploy
    echo "✅ Migrations completed successfully!"
    ;;
  dev)
    echo "🗄️  Running database migrations (dev mode)..."
    npm run migrate
    echo "✅ Migrations completed successfully!"
    ;;
  status)
    echo "📊 Checking migration status..."
    npx prisma migrate status
    ;;
  *)
    echo "Usage: $0 [migrate|dev|status]"
    exit 1
    ;;
esac


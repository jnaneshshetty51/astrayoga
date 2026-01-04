#!/bin/bash
# Deployment script for AstraYoga
# Usage: ./deploy.sh [environment]
# Environment: development, staging, production (default: production)

set -e

ENVIRONMENT=${1:-production}
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

echo "🚀 Starting deployment for environment: $ENVIRONMENT"
echo "📁 Project root: $PROJECT_ROOT"

cd "$PROJECT_ROOT"

# Check if .env file exists
if [ ! -f "backend/.env" ]; then
  echo "❌ Error: backend/.env file not found"
  echo "   Please copy backend/.env.example to backend/.env and configure it"
  exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build backend
echo "🔨 Building backend..."
cd backend
npm run build

# Run database migrations
echo "🗄️  Running database migrations..."
npm run migrate:deploy

cd "$PROJECT_ROOT"

# Build web app
echo "🔨 Building web app..."
cd apps/web
npm run build

cd "$PROJECT_ROOT"

echo "✅ Build completed successfully!"
echo ""
echo "Next steps:"
echo "1. Start services using PM2:"
echo "   pm2 start backend/dist/index.js --name astrayoga-api"
echo "   pm2 start npm --name astrayoga-web -- start --workspace=@astrayoga/web"
echo ""
echo "2. Or use Docker Compose:"
echo "   cd infra/docker && docker-compose up -d"


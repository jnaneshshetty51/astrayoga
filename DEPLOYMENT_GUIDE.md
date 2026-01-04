# AstraYoga Deployment Guide

Complete deployment guide for hosting AstraYoga on Hostinger VPS with MinIO storage and PostgreSQL database.

## 📋 Table of Contents
- [Prerequisites](#prerequisites)
- [Server Setup](#server-setup)
- [Database Setup (PostgreSQL)](#database-setup-postgresql)
- [Storage Setup (MinIO)](#storage-setup-minio)
- [Backend Deployment](#backend-deployment)
- [Web App Deployment](#web-app-deployment)
- [Mobile App Deployment](#mobile-app-deployment)
- [Nginx Configuration](#nginx-configuration)
- [SSL/HTTPS Setup](#sslhttps-setup)
- [Monitoring & Maintenance](#monitoring--maintenance)

---

## Prerequisites

### Software Requirements
- **VPS:** Hostinger VPS with Ubuntu 20.04+ or similar
- **Node.js:** 20.x or higher
- **PostgreSQL:** 14.x or higher
- **PM2:** Process manager for Node.js
- **Nginx:** Web server and reverse proxy
- **Docker & Docker Compose:** For MinIO (optional but recommended)
- **Git:** For cloning repository

### Domain & DNS
- Domain name pointing to your VPS IP
- DNS A record configured

---

## Server Setup

### 1. Initial Server Configuration

```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Install required packages
sudo apt install -y curl wget git build-essential software-properties-common

# Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installations
node --version  # Should be 20.x or higher
npm --version
```

### 2. Install PM2

```bash
sudo npm install -g pm2
pm2 startup  # Follow the displayed command to set up PM2 on boot
```

### 3. Install Docker & Docker Compose

```bash
# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Verify installation
docker --version
docker-compose --version

# Log out and log back in for docker group to take effect
```

### 4. Install Nginx

```bash
sudo apt install -y nginx
sudo systemctl enable nginx
sudo systemctl start nginx
```

---

## Database Setup (PostgreSQL)

### 1. Install PostgreSQL

```bash
# Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### 2. Create Database and User

```bash
# Switch to postgres user
sudo -u postgres psql

# In PostgreSQL prompt, run:
CREATE DATABASE astrayoga;
CREATE USER astrayoga_user WITH ENCRYPTED PASSWORD 'your_secure_password_here';
GRANT ALL PRIVILEGES ON DATABASE astrayoga TO astrayoga_user;
ALTER USER astrayoga_user CREATEDB;
\q
```

### 3. Configure PostgreSQL for Remote Access (Optional)

```bash
# Edit PostgreSQL configuration
sudo nano /etc/postgresql/14/main/postgresql.conf

# Find and uncomment:
listen_addresses = 'localhost'

# Edit pg_hba.conf for authentication
sudo nano /etc/postgresql/14/main/pg_hba.conf

# Add at the end:
host    astrayoga    astrayoga_user    127.0.0.1/32    md5

# Restart PostgreSQL
sudo systemctl restart postgresql
```

---

## Storage Setup (MinIO)

### Option 1: Using Docker Compose (Recommended)

```bash
# Navigate to infra directory
cd /path/to/astrayoga/infra/docker

# Edit docker-compose.yml with your credentials
nano docker-compose.yml
```

Update the MinIO credentials in `docker-compose.yml`:
```yaml
environment:
  MINIO_ROOT_USER: your_minio_access_key
  MINIO_ROOT_PASSWORD: your_minio_secret_key
```

```bash
# Start MinIO
docker-compose up -d minio

# Verify MinIO is running
docker-compose ps
```

MinIO will be available at:
- **Console:** http://your-server-ip:9001
- **API:** http://your-server-ip:9000

### Option 2: Standalone MinIO Installation

```bash
# Download MinIO
wget https://dl.min.io/server/minio/release/linux-amd64/minio
chmod +x minio
sudo mv minio /usr/local/bin/

# Create data directory
sudo mkdir -p /var/lib/minio/data
sudo chown -R $USER:$USER /var/lib/minio

# Create MinIO user
sudo useradd -r -s /bin/false minio-user
sudo chown minio-user:minio-user /var/lib/minio

# Create systemd service
sudo nano /etc/systemd/system/minio.service
```

Add this content:
```ini
[Unit]
Description=MinIO Object Storage
After=network.target

[Service]
Type=simple
User=minio-user
Environment="MINIO_ROOT_USER=your_access_key"
Environment="MINIO_ROOT_PASSWORD=your_secret_key"
ExecStart=/usr/local/bin/minio server /var/lib/minio/data --console-address ":9001"
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
# Start MinIO service
sudo systemctl daemon-reload
sudo systemctl enable minio
sudo systemctl start minio

# Check status
sudo systemctl status minio
```

### 3. Create MinIO Bucket

```bash
# Install MinIO client
wget https://dl.min.io/client/mc/release/linux-amd64/mc
chmod +x mc
sudo mv mc /usr/local/bin/

# Configure MinIO client
mc alias set local http://localhost:9000 your_access_key your_secret_key

# Create bucket
mc mb local/astrayoga
mc anonymous set download local/astrayoga  # Optional: for public access to uploads
```

---

## Backend Deployment

### 1. Clone Repository

```bash
# Create application directory
sudo mkdir -p /var/www/astrayoga
sudo chown -R $USER:$USER /var/www/astrayoga
cd /var/www/astrayoga

# Clone repository
git clone https://github.com/jnaneshs470-dev/astrayoga.git .

# Navigate to backend
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

```bash
# Copy example environment file
cp .env.example .env

# Edit environment variables
nano .env
```

Required environment variables:
```env
# Server
NODE_ENV=production
PORT=3003

# Database
DATABASE_URL=postgresql://astrayoga_user:your_secure_password@localhost:5432/astrayoga

# JWT
JWT_SECRET=your_very_secure_jwt_secret_key_here
JWT_REFRESH_SECRET=your_very_secure_refresh_secret_key_here
JWT_EXPIRES_IN=1h
JWT_REFRESH_EXPIRES_IN=7d

# MinIO Storage
MINIO_ENDPOINT=localhost
MINIO_PORT=9000
MINIO_USE_SSL=false
MINIO_ACCESS_KEY=your_minio_access_key
MINIO_SECRET_KEY=your_minio_secret_key
MINIO_BUCKET=astrayoga

# Razorpay (if using)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret

# OTP Service (for SMS/Email)
OTP_EXPIRY=300
# Add your SMS/Email service credentials here

# CORS
CORS_ORIGIN=https://yourdomain.com,https://www.yourdomain.com

# Application
APP_URL=https://api.yourdomain.com
```

### 4. Run Database Migrations

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate deploy

# Optional: Seed initial data
npx prisma db seed
```

### 5. Build Backend

```bash
# Build TypeScript
npm run build
```

### 6. Start with PM2

```bash
# Start the backend
pm2 start dist/index.js --name astrayoga-backend

# Save PM2 configuration
pm2 save

# View logs
pm2 logs astrayoga-backend
```

Or create a PM2 ecosystem file (`ecosystem.config.js`):
```javascript
module.exports = {
  apps: [{
    name: 'astrayoga-backend',
    script: 'dist/index.js',
    instances: 2,
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3003
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    autorestart: true,
    max_memory_restart: '500M'
  }]
};
```

Then:
```bash
pm2 start ecosystem.config.js
pm2 save
```

---

## Web App Deployment

### 1. Navigate to Web Directory

```bash
cd /var/www/astrayoga/apps/web
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

```bash
# Create .env.local file
nano .env.local
```

Required environment variables:
```env
# API Configuration
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api

# Authentication
NEXT_PUBLIC_USE_MOCK_AUTH=false

# Razorpay (if using)
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id

# WebSocket (if using)
NEXT_PUBLIC_WS_URL=wss://api.yourdomain.com

# Application
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### 4. Build Web App

```bash
# Build for production
npm run build
```

This creates an optimized production build in `.next/` directory.

### 5. Start with PM2

```bash
# Start the Next.js server
pm2 start npm --name "astrayoga-web" -- start

# Or use the built standalone server
cd .next/standalone
pm2 start server.js --name "astrayoga-web"

# Save PM2 configuration
pm2 save
```

Or update PM2 ecosystem file:
```javascript
module.exports = {
  apps: [
    {
      name: 'astrayoga-backend',
      script: '../../backend/dist/index.js',
      cwd: '/var/www/astrayoga/backend',
      env: {
        NODE_ENV: 'production',
        PORT: 3003
      }
    },
    {
      name: 'astrayoga-web',
      script: 'node_modules/.bin/next',
      args: 'start',
      cwd: '/var/www/astrayoga/apps/web',
      env: {
        NODE_ENV: 'production',
        PORT: 3000
      }
    }
  ]
};
```

---

## Mobile App Deployment

### For Google Play Store (Android)

#### 1. Setup Environment

```bash
cd /var/www/astrayoga/apps/mobile

# Install dependencies
npm install --legacy-peer-deps
```

#### 2. Configure App

```bash
# Edit app.json
nano app.json
```

Update:
```json
{
  "expo": {
    "name": "AstraYoga",
    "slug": "astrayoga",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash-icon.png"
    },
    "android": {
      "package": "com.astrayoga.app",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png"
      }
    },
    "ios": {
      "bundleIdentifier": "com.astrayoga.app",
      "buildNumber": "1.0.0"
    },
    "extra": {
      "apiUrl": "https://api.yourdomain.com/api",
      "useMockData": false
    }
  }
}
```

#### 3. Build APK/AAB (Using EAS Build)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure EAS
eas build:configure

# Build for Android
eas build --platform android --profile production

# Or build locally (if you have Android SDK)
npx expo build:android -t app-bundle
```

#### 4. Submit to Play Store

1. Download the generated AAB file from EAS Build
2. Go to [Google Play Console](https://play.google.com/console)
3. Create a new app
4. Upload the AAB file
5. Complete store listing, content rating, etc.
6. Submit for review

### For Apple App Store (iOS)

#### 1. Build iOS App

```bash
# Build for iOS (requires macOS and Xcode)
eas build --platform ios --profile production
```

#### 2. Submit to App Store

1. Download the IPA file from EAS Build
2. Use Xcode or Transporter to submit
3. Complete App Store Connect listing
4. Submit for review

---

## Nginx Configuration

### 1. Create Nginx Configuration

```bash
sudo nano /etc/nginx/sites-available/astrayoga
```

Add this configuration:

```nginx
# Upstream for backend API
upstream backend {
    server localhost:3003;
    keepalive 64;
}

# Upstream for Next.js web app
upstream webapp {
    server localhost:3000;
    keepalive 64;
}

# API Server (api.yourdomain.com)
server {
    listen 80;
    server_name api.yourdomain.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name api.yourdomain.com;

    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/api.yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.yourdomain.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Increase body size for file uploads
    client_max_body_size 50M;

    # Backend API
    location /api {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 300s;
        proxy_connect_timeout 75s;
    }

    # WebSocket support (if needed)
    location /ws {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_read_timeout 86400;
    }
}

# Web App (www.yourdomain.com or yourdomain.com)
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Increase body size for file uploads
    client_max_body_size 50M;

    # Next.js web app
    location / {
        proxy_pass http://webapp;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Static assets caching
    location /_next/static {
        proxy_pass http://webapp;
        proxy_cache_valid 200 60m;
        add_header Cache-Control "public, immutable";
    }
}

# MinIO Console (Optional - for admin access)
server {
    listen 80;
    server_name minio.yourdomain.com;

    location / {
        proxy_pass http://localhost:9001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### 2. Enable Site and Test

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/astrayoga /etc/nginx/sites-enabled/

# Test Nginx configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

---

## SSL/HTTPS Setup

### Install Certbot (Let's Encrypt)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obtain SSL certificates
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
sudo certbot --nginx -d api.yourdomain.com

# Auto-renewal test
sudo certbot renew --dry-run
```

Certificates will auto-renew via cron job.

---

## Monitoring & Maintenance

### 1. PM2 Monitoring

```bash
# View all processes
pm2 list

# View logs
pm2 logs

# Monitor resources
pm2 monit

# Restart application
pm2 restart astrayoga-backend
pm2 restart astrayoga-web
```

### 2. Database Backups

```bash
# Create backup script
sudo nano /usr/local/bin/backup-db.sh
```

Add:
```bash
#!/bin/bash
BACKUP_DIR="/var/backups/postgresql"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR

# Backup database
PGPASSWORD='your_secure_password' pg_dump -U astrayoga_user -h localhost astrayoga > $BACKUP_DIR/astrayoga_$DATE.sql

# Compress backup
gzip $BACKUP_DIR/astrayoga_$DATE.sql

# Delete backups older than 30 days
find $BACKUP_DIR -name "*.sql.gz" -mtime +30 -delete

echo "Backup completed: astrayoga_$DATE.sql.gz"
```

```bash
# Make executable
sudo chmod +x /usr/local/bin/backup-db.sh

# Add to crontab (daily at 2 AM)
crontab -e
# Add: 0 2 * * * /usr/local/bin/backup-db.sh
```

### 3. Application Logs

```bash
# PM2 logs location
~/.pm2/logs/

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# PostgreSQL logs
sudo tail -f /var/log/postgresql/postgresql-14-main.log
```

### 4. Update Application

```bash
cd /var/www/astrayoga

# Pull latest changes
git pull origin main

# Update backend
cd backend
npm install
npm run build
pm2 restart astrayoga-backend

# Update web app
cd ../apps/web
npm install
npm run build
pm2 restart astrayoga-web

# Run database migrations if needed
cd ../../backend
npx prisma migrate deploy
```

### 5. Health Checks

Create a simple health check script:

```bash
# Backend health check
curl https://api.yourdomain.com/api/health

# Web app health check
curl https://yourdomain.com
```

---

## Security Checklist

- [ ] Change all default passwords
- [ ] Use strong JWT secrets (at least 32 characters)
- [ ] Enable firewall (UFW)
- [ ] Configure fail2ban
- [ ] Set up regular backups
- [ ] Enable SSL/HTTPS for all domains
- [ ] Restrict database access to localhost only
- [ ] Secure MinIO with strong credentials
- [ ] Enable Nginx rate limiting
- [ ] Set up monitoring alerts
- [ ] Keep system packages updated
- [ ] Use environment variables for all secrets
- [ ] Enable CORS only for required domains
- [ ] Set up log rotation

### Firewall Configuration

```bash
# Install UFW
sudo apt install -y ufw

# Allow SSH, HTTP, HTTPS
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# Enable firewall
sudo ufw enable

# Check status
sudo ufw status
```

---

## Troubleshooting

### Backend not starting
```bash
# Check PM2 logs
pm2 logs astrayoga-backend

# Check if port is in use
sudo lsof -i :3003

# Check environment variables
cd /var/www/astrayoga/backend
cat .env
```

### Database connection issues
```bash
# Test PostgreSQL connection
psql -U astrayoga_user -h localhost -d astrayoga

# Check PostgreSQL status
sudo systemctl status postgresql

# Check PostgreSQL logs
sudo tail -f /var/log/postgresql/postgresql-14-main.log
```

### MinIO connection issues
```bash
# Check MinIO status
docker-compose ps
# or
sudo systemctl status minio

# Test MinIO connection
curl http://localhost:9000/minio/health/live
```

### Web app build errors
```bash
# Clear Next.js cache
rm -rf apps/web/.next

# Rebuild
cd apps/web
npm run build
```

---

## Quick Reference Commands

```bash
# Restart all services
pm2 restart all
sudo systemctl restart nginx

# View all services
pm2 list
sudo systemctl status nginx
sudo systemctl status postgresql

# Database backup
/usr/local/bin/backup-db.sh

# Database restore
gunzip < backup.sql.gz | psql -U astrayoga_user -h localhost astrayoga

# View logs
pm2 logs
sudo journalctl -u nginx -f
```

---

## Support

For issues or questions:
- Check logs first: `pm2 logs` and `sudo journalctl -xe`
- Review this guide for common issues
- Check GitHub issues: https://github.com/jnaneshs470-dev/astrayoga/issues

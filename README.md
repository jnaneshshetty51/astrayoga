# AstraYoga

A full-stack studio management platform for yoga and fitness studios — built with Next.js, React Native (Expo), and Node.js/Express in a monorepo architecture.

## Overview

AstraYoga provides a comprehensive suite of tools for studio owners and administrators to manage classes, memberships, bookings, instructors, payments, and analytics — across both web and mobile platforms.

### Key Features

- **Multi-role access control** — Super Admin, Org Admin, Location Manager, Finance, Instructor, Client
- **Class scheduling & management** — Create, track, and manage yoga/fitness classes
- **Booking & attendance tracking** — Handle client bookings and attendance records
- **Membership management** — Multiple membership types, statuses, trial periods, and subscriptions
- **Payment processing** — Razorpay integration for seamless payment handling
- **Instructor management** — Profiles, reviews, notes, and substitute requests
- **Revenue & analytics** — Business metrics, growth tracking, retention cohort charts
- **Multi-location support** — Manage multiple studio locations under one organization
- **File storage** — MinIO integration for documents and media

---

## Tech Stack

### Web (`apps/web`)
| Technology | Purpose |
|---|---|
| Next.js 15 + React 19 | Frontend framework |
| TypeScript | Type safety |
| TailwindCSS | Styling |
| TanStack Query v5 | Data fetching & caching |
| TanStack Table v8 | Data tables |
| Recharts | Charts & analytics |
| Axios | HTTP client |
| jsPDF + xlsx | PDF & Excel export |
| React Hot Toast | Notifications |

### Mobile (`apps/mobile`)
| Technology | Purpose |
|---|---|
| React Native 0.81 + Expo 54 | Mobile framework |
| React Navigation | Routing |
| TanStack Query v5 | Data management |
| Expo Camera / Calendar / Auth | Native device features |
| Expo Secure Store | Secure local storage |

### Backend (`backend`)
| Technology | Purpose |
|---|---|
| Node.js + Express 4 | API server |
| TypeScript | Type safety |
| Prisma 5 + PostgreSQL | ORM & database |
| JWT + bcryptjs | Authentication |
| Razorpay | Payment gateway |
| MinIO | Object/file storage |
| Helmet + express-rate-limit | Security |

### Infrastructure (`infra`)
- **Docker & Docker Compose** — Containerized deployment
- **Nginx** — Reverse proxy & SSL termination
- **PM2** — Node.js process management
- **Automated scripts** — DB migrations, backups, deployment

---

## Project Structure

```
AstraYoga/
├── apps/
│   ├── web/                  # Next.js web application
│   │   └── src/
│   │       ├── app/          # Next.js App Router pages
│   │       ├── components/   # Reusable UI components
│   │       ├── contexts/     # React contexts (auth, session)
│   │       ├── hooks/        # Custom hooks
│   │       └── lib/          # Utilities & helpers
│   └── mobile/               # React Native (Expo) mobile app
├── backend/
│   └── src/
│       ├── controllers/      # Request handlers (13 modules)
│       ├── routes/           # REST API route definitions
│       ├── middleware/        # Auth, validation, error handling
│       ├── services/         # Business logic
│       └── config/           # DB & environment config
├── packages/
│   ├── api-client/           # Shared API client
│   ├── ui/                   # Shared UI components
│   └── utils/                # Shared utilities
├── infra/
│   ├── docker/               # Docker Compose config
│   ├── nginx/                # Nginx config
│   └── scripts/              # Deployment & migration scripts
├── DEPLOYMENT_GUIDE.md
├── BUILD_INSTRUCTIONS.md
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- PostgreSQL
- MinIO (or compatible S3 storage)

### Installation

```bash
# Clone the repository
git clone https://github.com/jnaneshs470-dev/astrayoga.git
cd astrayoga

# Install all workspace dependencies
npm install
```

### Environment Setup

```bash
# Copy and configure environment variables
cp backend/.env.example backend/.env
# Edit backend/.env with your database, MinIO, JWT, and Razorpay credentials
```

### Running Locally

```bash
# Start the backend API
cd backend && npm run dev

# Start the web app (in a separate terminal)
npm run dev

# Start the mobile app (in a separate terminal)
npm run dev:mobile
```

### Database Setup

```bash
cd backend

# Run Prisma migrations
npm run migrate

# Seed with sample data
npm run db:seed
```

---

## API Overview

The backend exposes a RESTful API covering the following domains:

| Module | Endpoints |
|---|---|
| Auth | Login, register, refresh tokens, OTP |
| Users | CRUD, roles, permissions |
| Clients | Profiles, memberships, history |
| Instructors | Profiles, reviews, substitutes |
| Classes | Schedule, status, capacity |
| Bookings | Create, cancel, waitlist |
| Payments | Process, refund, history |
| Organizations | Onboarding, settings |
| Locations | Multi-location management |
| Revenue | Metrics, reports |
| Growth | Analytics, KPIs |
| Super Admin | Platform-wide settings |

---

## Deployment

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for full production deployment instructions covering:
- VPS setup (Hostinger)
- PostgreSQL & MinIO configuration
- Nginx + SSL setup
- PM2 process management
- Automated backups

For mobile builds, see [BUILD_INSTRUCTIONS.md](BUILD_INSTRUCTIONS.md).

---

## User Roles

| Role | Access |
|---|---|
| Super Admin | Full platform access, org management |
| Org Admin | Full access within their organization |
| Location Manager | Manage classes, instructors at a location |
| Finance | Revenue, payment records |
| Instructor | Own schedule, client interactions |
| Client | Bookings, attendance, membership |

---

## License

Private — All rights reserved.

import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import { env } from './config/env.js'
import { errorHandler } from './middleware/errorHandler.js'
import { notFoundHandler } from './middleware/notFoundHandler.js'

// Import routes
import authRoutes from './routes/auth.routes.js'
import userRoutes from './routes/user.routes.js'
import classRoutes from './routes/class.routes.js'
import clientRoutes from './routes/client.routes.js'
import instructorRoutes from './routes/instructor.routes.js'
import paymentRoutes from './routes/payment.routes.js'
import bookingRoutes from './routes/booking.routes.js'
import organizationRoutes from './routes/organization.routes.js'
import superAdminRoutes from './routes/super-admin.routes.js'
import revenueRoutes from './routes/revenue.routes.js'
import storeRoutes from './routes/store.routes.js'
import growthRoutes from './routes/growth.routes.js'
import trialRoutes from './routes/trial.routes.js'

const app = express()

// Security middleware
app.use(helmet())

// CORS
const corsOptions = {
  origin: env.CORS_ORIGIN.split(','),
  credentials: true,
}
app.use(cors(corsOptions))

// Body parsing
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
})
app.use('/api/', limiter)

// Root route
app.get('/', (req, res) => {
  res.json({
    name: 'AstraYoga API',
    version: '1.0.0',
    status: 'ok',
    timestamp: new Date().toISOString(),
    endpoints: {
      health: '/health',
      api: '/api',
      auth: '/api/auth',
      apiStatus: '/api/status',
    },
  })
})

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// API info route
app.get('/api', (req, res) => {
  res.json({
    name: 'AstraYoga API',
    version: '1.0.0',
    status: 'ok',
    timestamp: new Date().toISOString(),
    endpoints: {
      auth: '/api/auth',
      users: '/api/user',
      classes: '/api/classes',
      clients: '/api/clients',
      instructors: '/api/instructors',
      payments: '/api/payments',
      bookings: '/api/bookings',
      superAdmin: '/api/super-admin',
    },
  })
})

// API status route
app.get('/api/status', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: env.NODE_ENV,
    version: '1.0.0',
  })
})

// API routes
app.use('/api/auth', authRoutes)
app.use('/api/user', userRoutes)
app.use('/api/classes', classRoutes)
app.use('/api/clients', clientRoutes)
app.use('/api/instructors', instructorRoutes)
app.use('/api/payments', paymentRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/organization', organizationRoutes)
app.use('/api/super-admin', superAdminRoutes)
app.use('/api/revenue', revenueRoutes)
app.use('/api/store', storeRoutes)
app.use('/api/growth', growthRoutes)
app.use('/api/trial', trialRoutes)

// 404 handler
app.use(notFoundHandler)

// Error handler (must be last)
app.use(errorHandler)

const PORT = env.PORT

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📡 API available at ${env.API_URL}`)
  console.log(`🌍 Environment: ${env.NODE_ENV}`)
})


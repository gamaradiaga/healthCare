const express = require('express')
const config = require('./config/config')
const cors = require('cors')
const path = require('path')
const cookieParser = require('cookie-parser')
const helmet = require('helmet')
const morgan = require('morgan')
const corsOptions = require('./config/corsOptions')
const connectToDB = require('./config/connectToDB')
const { logger } = require('./middlewares/logger')
const errorHandler = require('./middlewares/errorHandler')
const uncaughtException = require('./utils/uncaughtException')
const errors = require('./lib/errors')
const { DEVELOPMENT } = require('./lib/constants')

const rootRoutes = require('./api/v1/routes/root.routes')
const authRoutes = require('./api/v1/routes/auth.routes')
const appointmentRoutes = require('./api/v1/routes/appointment.routes')
const dossierRoutes = require('./api/v1/routes/dossier.routes')
const patientRoutes = require('./api/v1/routes/patient.routes')
const doctorRoutes = require('./api/v1/routes/doctor.routes')
const clinicRoutes = require('./api/v1/routes/clinic.routes')
const specialityRoutes = require('./api/v1/routes/speciality.routes')
const userRoutes = require('./api/v1/routes/user.routes')
const roleRoutes = require('./api/v1/routes/role.routes')
const cityRoutes = require('./api/v1/routes/city.routes')
const countryRoutes = require('./api/v1/routes/country.routes')
const statusRoutes = require('./api/v1/routes/status.routes')
const genderRoutes = require('./api/v1/routes/gender.routes')
const notFoundRoutes = require('./api/v1/routes/notFound.routes')

// handle uncaught exception
process.on(errors.UNCAUGHTEXCEPTION, (error) => uncaughtException(error))

// create an express server
const appExpress = express()

// setting up logger
appExpress.use(logger)
if (config.app.ENV === DEVELOPMENT) appExpress.use(morgan('dev'))

// middlewares
// configure CORS
appExpress.use(cors(corsOptions))

// setting HTTP response headers
appExpress.use(helmet())

// built-in middlewares that parses incoming requests
appExpress.use(express.json())
appExpress.use(express.urlencoded({ extended: true }))
appExpress.use(cookieParser())

// serving static files
appExpress.use(express.static(path.join(__dirname, 'public')))

// routes
appExpress.use('/', rootRoutes)
appExpress.use('/auth', authRoutes)
appExpress.use('/api/v1/appointments', appointmentRoutes)
appExpress.use('/api/v1/dossiers', dossierRoutes)
appExpress.use('/api/v1/patients', patientRoutes)
appExpress.use('/api/v1/doctors', doctorRoutes)
appExpress.use('/api/v1/clinics', clinicRoutes)
appExpress.use('/api/v1/specialities', specialityRoutes)
appExpress.use('/api/v1/users', userRoutes)
appExpress.use('/api/v1/cities', cityRoutes)
appExpress.use('/api/v1/roles', roleRoutes)
appExpress.use('/api/v1/countries', countryRoutes)
appExpress.use('/api/v1/status', statusRoutes)
appExpress.use('/api/v1/genders', genderRoutes)
appExpress.all('*', notFoundRoutes)

// connect to database
connectToDB()

// global error handler
appExpress.use(errorHandler)

module.exports = appExpress

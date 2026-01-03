const allowedOrigins = require('./allowedOrigins')
const messages = require('../lib/messages').error
const httpStatusCodes = require('../lib/httpStatusCodes')
const httpMethods = require('../lib/httpMethods')

const corsOptions = {
  origin: (origin, callback) => {
    if (allowedOrigins.indexOf(origin) !== -1 || !origin) callback(null, true)
    else callback(new Error(messages.CORS, httpStatusCodes.BADREQUEST))
  },
  methods: [
    httpMethods.GET,
    httpMethods.POST,
    httpMethods.PUT,
    httpMethods.PATCH,
    httpMethods.DELETE,
  ],
  ceredentials: true,
  optionsSuccessStatus: 200,
}

module.exports = corsOptions

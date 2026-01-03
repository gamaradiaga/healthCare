const rateLimit = require('express-rate-limit')
const { logs } = require('./logger')

const loginLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5, // limit each IP to 5 login requests per window per minute
  message: {
    message:
      'Too many login attempts from this IP, plase try again after a 60 seconds pause',
  },
  handler: (request, response, next, options) => {
    logs(
      `Too Many Requests: ${options.message.message}\t${request.method}\t${request.url}\t${request.headers.origin}`,
      'errors.log',
    )
    response.status(options.statusCode).send(options.message)
  },
  standardHeaders: true, // return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // disable the `X-RateLimit-*` headers
})

module.exports = loginLimiter

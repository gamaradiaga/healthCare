const BaseError = require('../utils/BaseError')
const config = require('../config/config').app
const replaceText = require('../utils/replaceText')
const httpStatusCodes = require('../lib/httpStatusCodes')
const errors = require('../lib/errors')
const messages = require('../lib/messages').error
const { DEVELOPMENT } = require('../lib/constants')
const { logs } = require('./logger')

const handleCastError = (error) => {
  const path = `${error.path}: ${error.value}`
  const description = replaceText(messages.CASTERROR, '<VALUE>', path)
  return new BaseError(
    errors.CASTERROR,
    httpStatusCodes.BADREQUEST,
    description,
    true,
  )
}

const handleDuplicateKeyError = (error) => {
  const value = error.errorResponse.errmsg.match(/(["'])(\\?.)*?\1/)[0]
  const description = replaceText(messages.DUPLICATEKEYERROR, '<VALUE>', value)
  return new BaseError(
    errors.DUPLICATEKEYERROR,
    httpStatusCodes.CONFLICT,
    description,
    true,
  )
}

const handleValidationError = (error) => {
  let err = []
  err = Object.values(error.errors).map((element) => element.message)
  const value = err.join('. ')
  const description = replaceText(messages.VALIDATIONERROR, '<ERRORS>', value)
  return new BaseError(
    errors.VALIDATIONERROR,
    httpStatusCodes.NOTFOUND,
    description,
    true,
  )
}

const sendDevelopmentError = (error, response) => {
  console.log(`\n❌ Error: ${error.statusCode} - ${error.description}`)
  console.log(`⭕️ Stack: ${error.stack}\n`)
  response.status(error.statusCode).json({
    success: false,
    error: {
      name: error.name,
      description: error.description,
      ...error,
    },
  })
}

const sendProductionError = (error, response) => {
  if (error.isOperational) {
    console.log(`\n❌ Error: ${error.description}`)
    response.status(error.statusCode).json({
      success: false,
      error: {
        description: error.description,
      },
    })
  } else {
    console.log(`\n❌ Error: ${errors.SERVERERROR}`)
    response.status(httpStatusCodes.SERVERERROR).json({
      success: false,
      error: {
        description: errors.SERVERERROR,
      },
    })
  }
}

const errorHandler = (error, request, response, next) => {
  error.statusCode = error.statusCode || httpStatusCodes.SERVERERROR
  error.description = error.description || messages.SERVERERROR
  let err = { ...error, name: error.name }
  if (err.name === 'CastError') err = handleCastError(err)
  if (err.name === 'ValidationError') err = handleValidationError(err)
  if (err.code === 11000) err = handleDuplicateKeyError(err)
  if (config.ENV === DEVELOPMENT) sendDevelopmentError(err, response)
  else sendProductionError(err, response)
  logs(
    `${error.name}: ${error.message}\t${request.method}\t${request.url}\t${request.headers.origin}`,
    'errors.log',
  )
  next()
}

module.exports = errorHandler

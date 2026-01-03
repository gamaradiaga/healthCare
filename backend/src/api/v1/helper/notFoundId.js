const BaseError = require('../../../utils/BaseError')
const { NOTFOUNDERROR } = require('../../../lib/errors')
const httpStatusCodes = require('../../../lib/httpStatusCodes')
const messages = require('../../../lib/messages').error

const notFoundId = new BaseError(
  NOTFOUNDERROR,
  httpStatusCodes.NOTFOUND,
  messages.OBJECTIDNOTFOUND,
  true,
)

module.exports = notFoundId

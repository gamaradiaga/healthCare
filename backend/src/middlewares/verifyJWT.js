const jwt = require('jsonwebtoken')
const httpStatusCodes = require('../lib/httpStatusCodes')
const messages = require('../lib/messages').document
const { FAILED } = require('../lib/constants')

const verifyJWT = (request, response, next) => {
  const authHeader =
    request.headers.authorization || request.headers.Authorization
  if (!authHeader?.startsWith('Bearer ')) {
    return response.status(httpStatusCodes.UNAUTHORIZED).json({
      status: FAILED,
      message: messages.UNAUTHORIZED,
    })
  }
  const token = authHeader.split(' ')[1]
  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (error, decoded) => {
    if (error)
      return response.status(httpStatusCodes.FORBIDDEN).json({
        status: FAILED,
        message: messages.FORBIDDEN,
      })
    request.id = decoded.userInfo.id
    request.email = decoded.userInfo.email
    request.fullname = decoded.userInfo.fullname
    request.roles = decoded.userInfo.roles
    next()
  })
}

module.exports = verifyJWT

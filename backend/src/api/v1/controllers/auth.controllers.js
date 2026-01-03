const services = require('../services/auth.services')
const catchAsync = require('../../../middlewares/catchAsync')
const httpStatusCodes = require('../../../lib/httpStatusCodes')
const { FAILED, NODATA, SUCCESS } = require('../../../lib/constants')
const messages = require('../../../lib/messages').document
const notFoundId = require('../helper/notFoundId')
const jwt = require('jsonwebtoken')

// @desc REGISTER
// @route GET /auth/register
// @access PUBLIC
const register = catchAsync(async (request, response, next) => {})

// @desc LOGIN
// @route POST /auth/login
// @access PUBLIC
const login = catchAsync(async (request, response, next) => {
  const { email, password } = request.body
  if (!email || !password)
    return response.status(httpStatusCodes.BADREQUEST).json({
      status: FAILED,
      message: messages.REQUIRED,
    })
  const document = await services.getDocumentByEmail(email)
  if (!document || !document.isActive)
    return response.status(httpStatusCodes.UNAUTHORIZED).json({
      status: FAILED,
      message: messages.UNAUTHORIZED,
    })
  const isMatch = services.isPasswordMatch(password, document.password)
  if (!isMatch)
    return response.status(httpStatusCodes.UNAUTHORIZED).json({
      status: FAILED,
      message: messages.UNAUTHORIZED,
    })
  const accessToken = jwt.sign(
    {
      userInfo: {
        id: document._id,
        email,
        fullname: document.fullname,
        roles: document.roles,
      },
    },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN },
  )
  const refreshToken = jwt.sign(
    {
      userInfo: {
        id: document._id,
        email,
        fullname: document.fullname,
        roles: document.roles,
      },
    },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN },
  )
  response.cookie('jwt', refreshToken, {
    httpOnly: true, // accesible only by web server
    secure: false, // https
    sameSite: 'None', // cross-site cookie
    maxAge: 7 * 24 * 60 * 60 * 1000, //cookie expiry
  })
  response.status(httpStatusCodes.OK).json({
    status: SUCCESS,
    message: messages.LOGIN,
    user: email,
    accessToken,
  })
})

// @desc REFRESH
// @route GET /auth/refresh
// @access PUBLIC
const refresh = catchAsync(async (request, response, next) => {
  const cookies = request.cookies
  if (!cookies?.jwt)
    return response.status(httpStatusCodes.UNAUTHORIZED).json({
      status: FAILED,
      message: messages.UNAUTHORIZED,
    })
  const refreshToken = cookies.jwt
  jwt.verify(
    refreshToken,
    process.env.REFRESH_TOKEN_SECRET,
    async (error, decoded) => {
      if (error)
        return response.status(httpStatusCodes.FORBIDDEN).json({
          status: FAILED,
          message: messages.FORBIDDEN,
        })
      const document = await services.getDocumentByEmail(decoded.userInfo.email)
      if (!document)
        return response.status(httpStatusCodes.UNAUTHORIZED).json({
          status: FAILED,
          message: messages.UNAUTHORIZED,
        })
      const accessToken = jwt.sign(
        {
          userInfo: {
            id: document._id,
            email: decoded.userInfo.email,
            fullname: document.fullname,
            roles: document.roles,
          },
        },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN },
      )
      response.status(httpStatusCodes.OK).json({
        status: SUCCESS,
        message: messages.REFRESH,
        user: decoded.userInfo.email,
        accessToken,
      })
    },
  )
})

// @desc ME
// @route GET /auth/me
// @access PRIVATE
const me = catchAsync(async (request, response, next) => {})

// @desc LOGOUT
// @route GET /auth/logout
// @access PUBLIC
const logout = catchAsync(async (request, response, next) => {
  const cookies = request.cookies
  if (!cookies?.jwt) return response.status(204)
  response.clearCookie('jwt', {
    httpOnly: true,
    sameSite: 'None',
    secure: false,
  })
  response.status(200).json({
    status: SUCCESS,
    message: messages.LOGOUT,
  })
})

module.exports = { login, refresh, logout }

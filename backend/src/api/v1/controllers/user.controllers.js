const services = require('../services/user.services')
const catchAsync = require('../../../middlewares/catchAsync')
const httpStatusCodes = require('../../../lib/httpStatusCodes')
const { NODATA, SUCCESS } = require('../../../lib/constants')
const messages = require('../../../lib/messages').document
const notFoundId = require('../helper/notFoundId')

// @desc GET all documents
// @route GET /api/v1/users
// @access PRIVATE
const getDocuments = catchAsync(async (request, response, next) => {
  const documents = await services.getDocuments()
  const isEmpty = Array.isArray(documents) && documents.length < 1
  response.status(httpStatusCodes.OK).json({
    status: isEmpty ? NODATA : SUCCESS,
    quantity: documents.length,
    message: isEmpty ? messages.NOTFOUND : messages.FETCHEDALL,
    data: documents,
  })
})

// @desc GET one document by ID
// @route GET /api/v1/users/:id
// @access PRIVATE
const getDocument = catchAsync(async (request, response, next) => {
  const document = await services.getDocumentById(request.params.id)
  if (!document) return next(notFoundId)
  response.status(httpStatusCodes.OK).json({
    status: SUCCESS,
    message: messages.FETCHEDONE,
    data: document,
  })
})

// @desc SET a new document
// @route POST /api/v1/users
// access PRIVATE
const setDocument = catchAsync(async (request, response, next) => {
  const createdDocument = await services.createDocument(request.body)
  response.status(httpStatusCodes.CREATED).json({
    status: SUCCESS,
    message: messages.CREATED,
    data: createdDocument,
  })
})

// @desc UPDATE an existing document
// @route PATCH /api/v1/users/:id
// access PRIVATE
const updateDocument = catchAsync(async (request, response, next) => {
  const updatedDocument = await services.updateDocument(
    request.params.id,
    request.body,
  )
  if (!updatedDocument) return next(notFoundId)
  return response.status(httpStatusCodes.OK).json({
    status: SUCCESS,
    message: messages.UPDATED,
    data: updatedDocument,
  })
})

// @desc DELETE a document
// @route DELETE /api/v1/users/:id
// access PRIVATE
const deleteDocument = catchAsync(async (request, response, next) => {
  const deletedDocument = await services.deleteDocument(request.params.id)
  if (!deletedDocument) return next(notFoundId)
  return response.status(httpStatusCodes.OK).json({
    status: SUCCESS,
    message: messages.DELETED,
    data: deletedDocument,
  })
})

// @desc UPLOAD profile picture
// @route PATCH /api/v1/users/uploads/:id
// @access PRIVATE
const updateProfile = catchAsync(async (request, response, next) => {
  const uploadedFile = await services.uploadProfile(
    request.params.id,
    request.file,
  )
  if (!uploadedFile) return next(notFoundId)
  return response.status(httpStatusCodes.OK).json({
    status: SUCCESS,
    message: messages.UPLOADED,
    data: uploadedFile,
  })
})

module.exports = {
  getDocuments,
  getDocument,
  setDocument,
  updateDocument,
  deleteDocument,
  updateProfile,
}

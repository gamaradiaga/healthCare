const Gender = require('../models/Gender')

const getDocuments = async () => await Gender.find().lean()

const getDocumentById = async (id) => await Gender.findById(id).lean()

const createDocument = async (document) => await Gender.create(document)

const updateDocument = async (id, document) =>
  await Gender.findByIdAndUpdate(id, document, {
    new: true,
    runValidators: true,
  })

const deleteDocument = async (id) =>
  await Gender.findByIdAndDelete(id, { new: true })

module.exports = {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
}

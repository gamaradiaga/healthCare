const Status = require('../models/Status')

const getDocuments = async () => await Status.find().lean()

const getDocumentById = async (id) => await Status.findById(id).lean()

const createDocument = async (document) => await Status.create(document)

const updateDocument = async (id, document) =>
  await Status.findByIdAndUpdate(id, document, {
    new: true,
    runValidators: true,
  })

const deleteDocument = async (id) =>
  await Status.findByIdAndDelete(id, { new: true })

module.exports = {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
}

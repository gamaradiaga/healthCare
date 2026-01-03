const Country = require('../models/Country')

const getDocuments = async () => await Country.find().lean()

const getDocumentById = async (id) => await Country.findById(id).lean()

const createDocument = async (document) => await Country.create(document)

const updateDocument = async (id, document) =>
  await Country.findByIdAndUpdate(id, document, {
    new: true,
    runValidators: true,
  })

const deleteDocument = async (id) =>
  await Country.findByIdAndDelete(id, { new: true })

module.exports = {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
}

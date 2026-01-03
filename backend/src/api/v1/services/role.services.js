const Role = require('../models/Role')

const getDocuments = async () => await Role.find().lean()

const getDocumentById = async (id) => await Role.findById(id).lean()

const createDocument = async (document) => await Role.create(document)

const updateDocument = async (id, document) =>
  await Role.findByIdAndUpdate(id, document, {
    new: true,
    runValidators: true,
  })

const deleteDocument = async (id) =>
  await Role.findByIdAndDelete(id, { new: true })

module.exports = {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
}

const Speciality = require('../models/Speciality')

const getDocuments = async () => await Speciality.find().lean()

const getDocumentById = async (id) => await Speciality.findById(id).lean()

const createDocument = async (document) => await Speciality.create(document)

const updateDocument = async (id, document) =>
  await Speciality.findByIdAndUpdate(id, document, {
    new: true,
    runValidators: true,
  })

const deleteDocument = async (id) =>
  await Speciality.findByIdAndDelete(id, { new: true })

module.exports = {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
}

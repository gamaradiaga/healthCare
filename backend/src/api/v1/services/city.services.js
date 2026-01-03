const City = require('../models/City')
const Country = require('../models/Country')

const getDocuments = async () => await City.find().lean()

const getDocumentById = async (id) => await City.findById(id).lean()

const createDocument = async (document) => {
  const { city, country } = document
  const countryId = await Country.findOne({ country }).select('_id')
  return await City.create({ city, country: countryId })
}

const updateDocument = async (id, document) => {
  const { city, country } = document
  const countryId = await Country.findOne({ country }).select('_id')
  return await City.findByIdAndUpdate(
    id,
    { city, country: countryId },
    {
      new: true,
      runValidators: true,
    },
  )
}

const deleteDocument = async (id) =>
  await City.findByIdAndDelete(id, { new: true })

module.exports = {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
}

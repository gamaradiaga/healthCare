const Clinic = require('../models/Clinic')
const City = require('../models/City')

const getDocuments = async () => await Clinic.find().lean()

const getDocumentById = async (id) => await Clinic.findById(id).lean()

const createDocument = async (document) => {
  const { clinic, email, description, city, phone, rooms, isActive } = document
  const cityId = await City.findOne({ city }).select('_id')
  return await Clinic.create({
    clinic,
    email,
    description,
    city: cityId,
    phone,
    rooms,
    isActive,
  })
}

const updateDocument = async (id, document) => {
  const { clinic, email, description, city, phone, rooms, isActive } = document
  const cityId = await City.findOne({ city }).select('_id')
  return await Clinic.findByIdAndUpdate(
    id,
    { clinic, email, description, city: cityId, phone, rooms, isActive },
    {
      new: true,
      runValidators: true,
    },
  )
}

const deleteDocument = async (id) =>
  await Clinic.findByIdAndDelete(id, { new: true })

module.exports = {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
}

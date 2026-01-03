const Patient = require('../models/Patient')
const Gender = require('../models/Gender')
const City = require('../models/City')
const { format } = require('date-fns')
const formatToDate = require('../../../utils/formatToDate')

const getDocuments = async () => await Patient.find().lean()

const getDocumentById = async (id) => await Patient.findById(id).lean()

const createDocument = async (document) => {
  const {
    dni,
    fullname,
    email,
    phone,
    address,
    birth,
    gender,
    city,
    occupation,
    resume,
    isActive,
  } = document
  const genderId = await Gender.findOne({ gender }).select('_id')
  const cityId = await City.findOne({ city }).select('_id')
  const formattedBirth = format(new Date(formatToDate(birth)), 'MM/dd/yyyy')
  return await Patient.create({
    dni,
    fullname,
    email,
    phone,
    address,
    birth: formattedBirth,
    gender: genderId,
    city: cityId,
    occupation,
    resume,
    isActive,
  })
}

const updateDocument = async (id, document) => {
  const {
    dni,
    fullname,
    email,
    phone,
    address,
    birth,
    gender,
    city,
    occupation,
    resume,
    isActive,
  } = document
  const genderId = await Gender.findOne({ gender }).select('_id')
  const cityId = await City.findOne({ city }).select('_id')
  const formattedBirth = format(new Date(formatToDate(birth)), 'MM/dd/yyyy')
  return await Patient.findByIdAndUpdate(
    id,
    {
      dni,
      fullname,
      email,
      phone,
      address,
      birth: formattedBirth,
      gender: genderId,
      city: cityId,
      occupation,
      resume,
      isActive,
    },
    { new: true, runValidators: true },
  )
}

const deleteDocument = async (id) =>
  await Patient.findByIdAndDelete(id, { new: true })

module.exports = {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
}

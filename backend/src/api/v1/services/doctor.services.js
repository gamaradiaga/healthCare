const Doctor = require('../models/Doctor')
const Clinic = require('../models/Clinic')
const Gender = require('../models/Gender')
const City = require('../models/City')
const { format } = require('date-fns')
const specialitiesIds = require('../helper/specialitiesIds')
const formatToDate = require('../../../utils/formatToDate')

const getDocuments = async () => await Doctor.find().lean()

const getDocumentById = async (id) => await Doctor.findById(id).lean()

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
    clinic,
    room,
    specialities,
    schedule,
    timetable,
    fee,
    isActive,
  } = document
  const genderId = await Gender.findOne({ gender }).select('_id')
  const cityId = await City.findOne({ city }).select('_id')
  const clinicId = await Clinic.findOne({ clinic }).select('_id')
  const formattedBirth = format(new Date(formatToDate(birth)), 'MM/dd/yyyy')
  const formattedFee = !Number.isNaN(fee) ? Number(parseFloat(fee)) : fee
  const ids =
    Array.isArray(specialities) && specialities.length
      ? await specialitiesIds(specialities)
      : []
  return await Doctor.create({
    dni,
    fullname,
    email,
    phone,
    address,
    birth: formattedBirth,
    gender: genderId,
    city: cityId,
    clinic: clinicId,
    room,
    specialities: ids,
    schedule,
    timetable,
    fee: formattedFee,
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
    clinic,
    room,
    specialities,
    schedule,
    timetable,
    fee,
    isActive,
  } = document
  const genderId = await Gender.findOne({ gender }).select('_id')
  const cityId = await City.findOne({ city }).select('_id')
  const clinicId = await Clinic.findOne({ clinic }).select('_id')
  const formattedBirth = format(new Date(formatToDate(birth)), 'MM/dd/yyyy')
  const formattedFee = !Number.isNaN(fee) ? Number(parseFloat(fee)) : fee
  const ids =
    Array.isArray(specialities) && specialities.length
      ? await specialitiesIds(specialities)
      : []
  return await Doctor.findByIdAndUpdate(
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
      clinic: clinicId,
      room,
      specialities: ids,
      schedule,
      timetable,
      fee: formattedFee,
      isActive,
    },
    { new: true, runValidators: true },
  )
}

const deleteDocument = async (id) =>
  await Doctor.findByIdAndDelete(id, { new: true })

module.exports = {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
}

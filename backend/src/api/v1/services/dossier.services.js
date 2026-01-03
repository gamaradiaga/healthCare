const Dossier = require('../models/Dossier')
const Clinic = require('../models/Clinic')
const Doctor = require('../models/Doctor')
const Patient = require('../models/Patient')
const { format } = require('date-fns')
const formatToDate = require('../../../utils/formatToDate')

const getDocuments = async () => await Dossier.find().lean()

const getDocumentById = async (id) => await Dossier.findById(id).lean()

const createDocument = async (document) => {
  const {
    meet,
    basic,
    symptoms,
    diagnose,
    treatment,
    notes,
    exams,
    clinic,
    doctor,
    patient,
    nextMeet,
  } = document
  const clinicId = await Clinic.findOne({ clinic }).select('_id')
  const doctorId = await Doctor.findOne({ fullname: doctor }).select('_id')
  const patientId = await Patient.findOne({ fullname: patient }).select('_id')
  const formattedMeet = format(new Date(formatToDate(meet)), 'MM/dd/yyyy')
  const formattedNextMeet = format(
    new Date(formatToDate(nextMeet)),
    'MM/dd/yyyy',
  )
  return await Dossier.create({
    meet: formattedMeet,
    basic,
    symptoms,
    diagnose,
    treatment,
    notes,
    exams,
    clinic: clinicId,
    doctor: doctorId,
    patient: patientId,
    nextMeet: formattedNextMeet,
  })
}

const updateDocument = async (id, document) => {
  const {
    meet,
    basic,
    symptoms,
    diagnose,
    treatment,
    notes,
    exams,
    clinic,
    doctor,
    patient,
    nextMeet,
  } = document
  const clinicId = await Clinic.findOne({ clinic }).select('_id')
  const doctorId = await Doctor.findOne({ fullname: doctor }).select('_id')
  const patientId = await Patient.findOne({ fullname: patient }).select('_id')
  const formattedMeet = format(new Date(formatToDate(meet)), 'MM/dd/yyyy')
  const formattedNextMeet = format(
    new Date(formatToDate(nextMeet)),
    'MM/dd/yyyy',
  )
  return await Dossier.findByIdAndUpdate(
    id,
    {
      meet: formattedMeet,
      basic,
      symptoms,
      diagnose,
      treatment,
      notes,
      exams,
      clinic: clinicId,
      doctor: doctorId,
      patient: patientId,
      nextMeet: formattedNextMeet,
    },
    { new: true, runValidators: true },
  )
}

const deleteDocument = async (id) =>
  await Dossier.findByIdAndDelete(id, { new: true })

module.exports = {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
}

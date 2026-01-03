const Appointment = require('../models/Appointment')
const Clinic = require('../models/Clinic')
const Doctor = require('../models/Doctor')
const Patient = require('../models/Patient')
const Status = require('../models/Status')
const { format } = require('date-fns')
const formatToDate = require('../../../utils/formatToDate')

const getDocuments = async () => await Appointment.find().lean()

const getDocumentById = async (id) => await Appointment.findById(id).lean()

const createDocument = async (document) => {
  const { dateTime, clinic, doctor, patient, status } = document
  const clinicId = await Clinic.findOne({ clinic }).select('_id')
  const doctorId = await Doctor.findOne({ fullname: doctor }).select('_id')
  const patientId = await Patient.findOne({ fullname: patient }).select('_id')
  const statusId = await Status.findOne({ status }).select('_id')
  const formattedDateTime = format(
    new Date(formatToDate(dateTime)),
    'MM/dd/yyyy hh:mm:ss',
  )
  return await Appointment.create({
    dateTime: formattedDateTime,
    clinic: clinicId,
    doctor: doctorId,
    patient: patientId,
    status: statusId,
  })
}

const updateDocument = async (id, document) => {
  const { dateTime, clinic, doctor, patient, status } = document
  const clinicId = await Clinic.findOne({ clinic }).select('_id')
  const doctorId = await Doctor.findOne({ fullname: doctor }).select('_id')
  const patientId = await Patient.findOne({ fullname: patient }).select('_id')
  const statusId = await Status.findOne({ status }).select('_id')
  const formattedDateTime = format(
    new Date(formatToDate(dateTime)),
    'MM/dd/yyyy hh:mm:ss',
  )
  return await Appointment.findByIdAndUpdate(
    id,
    {
      dateTime: formattedDateTime,
      clinic: clinicId,
      doctor: doctorId,
      patient: patientId,
      status: statusId,
    },
    { new: true, runValidators: true },
  )
}

const deleteDocument = async (id) =>
  await Appointment.findByIdAndDelete(id, { new: true })

module.exports = {
  getDocuments,
  getDocumentById,
  createDocument,
  updateDocument,
  deleteDocument,
}

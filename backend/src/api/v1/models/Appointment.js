const mongoose = require('mongoose')
const patterns = require('../helper/patterns')
const errors = require('../helper/errors/appointment.errors')

const appointmentSchema = new mongoose.Schema(
  {
    dateTime: {
      type: Date,
      required: [true, errors.dateTime.REQUIRED],
      minlength: [20, errors.dateTime.MINLENGTH],
      maxlength: [20, errors.dateTime.MAXLENGTH],
      match: [patterns.DATETIME, errors.dateTime.MATCH],
    },
    clinic: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Clinic',
      required: [true, errors.clinic.REQUIRED],
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: [true, errors.doctor.REQUIRED],
    },
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: [true, errors.patient.REQUIRED],
    },
    status: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Status',
      required: [true, errors.status.REQUIRED],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
)

module.exports = mongoose.model('Appointment', appointmentSchema)

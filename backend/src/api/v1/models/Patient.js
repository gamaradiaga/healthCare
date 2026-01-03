const mongoose = require('mongoose')
const patterns = require('../helper/patterns')
const errors = require('../helper/errors/patient.errors')

const patientSchema = new mongoose.Schema(
  {
    dni: {
      type: String,
      required: [true, errors.dni.REQUIRED],
      unique: true,
      trim: true,
      minlength: [15, errors.dni.MINLENGTH],
      maxlength: [15, errors.dni.MAXLENGTH],
      match: [patterns.DNI, errors.dni.MATCH],
    },
    fullname: {
      type: String,
      required: [true, errors.fullname.REQUIRED],
      trim: true,
      minlength: [8, errors.fullname.MINLENGTH],
      maxlength: [150, errors.fullname.MAXLENGTH],
      match: [patterns.FULLNAME, errors.fullname.MATCH],
    },
    email: {
      type: String,
      required: [true, errors.email.REQUIRED],
      unique: true,
      lowercase: true,
      trim: true,
      minlength: [12, errors.email.MINLENGTH],
      maxlength: [120, errors.email.MAXLENGTH],
      match: [patterns.EMAIL, errors.email.MATCH],
    },
    phone: {
      type: String,
      required: [true, errors.phone.REQUIRED],
      trim: true,
      minlength: [8, errors.phone.MINLENGTH],
      maxlength: [80, errors.phone.MAXLENGTH],
      match: [patterns.PHONE, errors.phone.MATCH],
    },
    address: {
      type: String,
      required: [true, errors.address.REQUIRED],
      trim: true,
      minlength: [8, errors.address.MINLENGTH],
      maxlength: [120, errors.address.MAXLENGTH],
    },
    birth: {
      type: Date,
      required: [true, errors.birthDate.REQUIRED],
      minlength: [10, errors.birthDate.MINLENGTH],
      maxlength: [10, errors.birthDate.MAXLENGTH],
      match: [patterns.DATE, errors.birthDate.MATCH],
    },
    gender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Gender',
      required: [true, errors.gender.VALID],
    },
    city: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'City',
      required: [true, errors.city.VALID],
    },
    occupation: {
      type: String,
      required: [true, errors.occupation.REQUIRED],
      minlength: [8, errors.occupation.MINLENGTH],
      maxlength: [100, errors.occupation.MAXLENGTH],
    },
    resume: {
      type: String,
      required: [true, errors.resume.REQUIRED],
      minlength: [8, errors.resume.MINLENGTH],
      maxlength: [200, errors.resume.MAXLENGTH],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
)

module.exports = mongoose.model('Patient', patientSchema)

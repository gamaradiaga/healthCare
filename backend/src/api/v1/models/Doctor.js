const mongoose = require('mongoose')
const patterns = require('../helper/patterns')
const errors = require('../helper/errors/doctor.errors')

const doctorSchema = new mongoose.Schema(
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
    clinic: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Clinic',
      required: [true, errors.clinic.VALID],
    },
    room: {
      type: Number,
      required: [true, errors.room.REQUIRED],
      validate: {
        validator(value) {
          return (
            typeof value === 'number' &&
            !Number.isNaN(value) &&
            value > 0 &&
            value <= 100
          )
        },
        message: errors.room.MATCH,
      },
      match: [patterns.ROOMS, errors.room.MATCH],
    },
    specialities: {
      type: [mongoose.Schema.Types.ObjectId],
      validate: {
        validator(ids) {
          return !ids.includes(null)
        },
        message: errors.specialities.MATCH,
      },
      ref: 'Speciality',
    },
    schedule: {
      type: [Boolean],
      required: [true, errors.schedule.REQUIRED],
      default: [false, false, false, false, false],
    },
    timetable: {
      type: [String],
      required: [true, errors.timetable.REQUIRED],
      minlength: [13, errors.timetable.MINLENGTH],
      maxlength: [13, errors.timetable.MAXLENGTH],
      match: [patterns.DATE, errors.timetable.MATCH],
    },
    fee: {
      type: Number,
      required: [true, errors.fee.REQUIRED],
      validate: {
        validator(value) {
          return typeof value === 'number' && !Number.isNaN(value)
        },
        message: errors.fee.MATCH,
      },
      match: [patterns.FEE, errors.fee.MATCH],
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

module.exports = mongoose.model('Doctor', doctorSchema)

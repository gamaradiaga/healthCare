const mongoose = require('mongoose')
const patterns = require('../helper/patterns')
const errors = require('../helper/errors/clinic.errors')

const clinicSchema = new mongoose.Schema(
  {
    clinic: {
      type: String,
      required: [true, errors.clinic.REQUIRED],
      unique: true,
      trim: true,
      minlength: [8, errors.clinic.MINLENGTH],
      maxlength: [120, errors.clinic.MAXLENGTH],
      match: [patterns.CLINIC, errors.clinic.MATCH],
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
    description: {
      type: String,
      required: [true, errors.description.REQUIRED],
      trim: true,
      minlength: [8, errors.description.MINLENGTH],
      maxlength: [200, errors.description.MAXLENGTH],
    },
    city: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'City',
      required: [true, errors.city.VALID],
    },
    phone: {
      type: String,
      required: [true, errors.phone.REQUIRED],
      trim: true,
      minlength: [8, errors.phone.MINLENGTH],
      maxlength: [80, errors.phone.MAXLENGTH],
      match: [patterns.PHONE, errors.phone.MATCH],
    },
    rooms: {
      type: Number,
      required: [true, errors.rooms.REQUIRED],
      validate: {
        validator(value) {
          return (
            typeof value === 'number' &&
            !Number.isNaN(value) &&
            value > 0 &&
            value <= 100
          )
        },
        message: errors.rooms.MATCH,
      },
      match: [patterns.ROOMS, errors.rooms.MATCH],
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

module.exports = mongoose.model('Clinic', clinicSchema)

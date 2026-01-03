const mongoose = require('mongoose')
const patterns = require('../helper/patterns')
const errors = require('../helper/errors/speciality.errors')

const specialitySchema = new mongoose.Schema(
  {
    speciality: {
      type: String,
      required: [true, errors.speciality.REQUIRED],
      unique: true,
      minlength: [8, errors.speciality.MINLENGTH],
      maxlength: [120, errors.speciality.MAXLENGTH],
      match: [patterns.SPECIALITY, errors.speciality.MATCH],
    },
    description: {
      type: String,
      required: [true, errors.description.REQUIRED],
      trim: true,
      minlength: [8, errors.description.MINLENGTH],
      maxlength: [200, errors.description.MAXLENGTH],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
)

module.exports = mongoose.model('Speciality', specialitySchema)

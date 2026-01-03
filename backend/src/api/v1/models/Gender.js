const mongoose = require('mongoose')
const patterns = require('../helper/patterns')
const errors = require('../helper/errors/gender.errors')

const genderSchema = new mongoose.Schema(
  {
    gender: {
      type: String,
      required: [true, errors.REQUIRED],
      unique: true,
      lowercase: true,
      minlength: [4, errors.MINLENGTH],
      maxlength: [10, errors.MAXLENGTH],
      match: [patterns.GENDER, errors.MATCH],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
)

module.exports = mongoose.model('Gender', genderSchema)

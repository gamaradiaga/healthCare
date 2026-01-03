const mongoose = require('mongoose')
const patterns = require('../helper/patterns')
const errors = require('../helper/errors/country.errors')

const countrySchema = new mongoose.Schema(
  {
    country: {
      type: String,
      required: [true, errors.REQUIRED],
      unique: true,
      minlength: [3, errors.MINLENGTH],
      maxlength: [150, errors.MAXLENGTH],
      match: [patterns.COUNTRY, errors.MATCH],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
)

module.exports = mongoose.model('Country', countrySchema)

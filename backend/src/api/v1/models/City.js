const mongoose = require('mongoose')
const patterns = require('../helper/patterns')
const errors = require('../helper/errors/city.errors')

const citySchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: [true, errors.city.REQUIRED],
      unique: true,
      minlength: [3, errors.city.MINLENGTH],
      maxlength: [150, errors.city.MAXLENGTH],
      match: [patterns.CITY, errors.city.MATCH],
    },
    country: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Country',
      required: [true, errors.country.VALID],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
)

module.exports = mongoose.model('City', citySchema)

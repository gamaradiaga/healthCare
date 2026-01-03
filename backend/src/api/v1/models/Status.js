const mongoose = require('mongoose')
const patterns = require('../helper/patterns')
const errors = require('../helper/errors/status.errors')

const statusSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      required: [true, errors.REQUIRED],
      unique: true,
      lowercase: true,
      minlength: [6, errors.MINLENGTH],
      maxlength: [12, errors.MAXLENGTH],
      match: [patterns.STATUS, errors.MATCH],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
)

module.exports = mongoose.model('Status', statusSchema)

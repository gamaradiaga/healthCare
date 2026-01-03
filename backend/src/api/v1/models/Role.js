const mongoose = require('mongoose')
const patterns = require('../helper/patterns')
const errors = require('../helper/errors/role.errors')

const roleSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: [true, errors.role.REQUIRED],
      unique: true,
      lowercase: true,
      minlength: [5, errors.role.MINLENGTH],
      maxlength: [12, errors.role.MAXLENGTH],
      match: [patterns.ROLE, errors.role.MATCH],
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

module.exports = mongoose.model('Role', roleSchema)

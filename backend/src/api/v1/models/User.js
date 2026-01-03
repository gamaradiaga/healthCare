const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const patterns = require('../helper/patterns')
const errors = require('../helper/errors/user.errors')

const saltWorkFactor = 10

const userSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: [true, errors.fullname.REQUIRED],
      trim: true,
      maxlength: [150, errors.fullname.MAXLENGTH],
      minlength: [8, errors.fullname.MINLENGTH],
      match: [patterns.FULLNAME, errors.fullname.MATCH],
    },
    email: {
      type: String,
      required: [true, errors.email.REQUIRED],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: [120, errors.email.MAXLENGTH],
      minlength: [12, errors.email.MINLENGTH],
      match: [patterns.EMAIL, errors.email.MATCH],
    },
    password: {
      type: String,
      required: [true, errors.password.REQUIRED],
      trim: true,
      maxlength: [256, errors.password.MAXLENGTH],
      minlength: [8, errors.password.MINLENGTH],
      match: [patterns.PASSWORD, errors.password.MATCH],
      select: false,
    },
    profile: {
      type: String,
      default: 'profile.png',
    },
    roles: {
      type: [mongoose.Schema.Types.ObjectId],
      validate: {
        validator(ids) {
          return !ids.includes(null)
        },
        message: errors.roles.MATCH,
      },
      ref: 'Role',
      required: [true, errors.roles.REQUIRED],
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

userSchema.pre('save', async function (next) {
  const salt = await bcrypt.genSalt(saltWorkFactor)
  this.password = await bcrypt.hash(this.password, salt)
  return next()
})

userSchema.static(
  'comparePassword',
  async function comparePassword(password, passwordDB) {
    return await bcrypt.compare(password, passwordDB)
  },
)

module.exports = mongoose.model('User', userSchema)

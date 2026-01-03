const dniErrors = require('./dni.errors')
const fullnameErrors = require('./fullname.errors')
const emailErrors = require('./email.errors')
const phoneErrors = require('./phone.errors')
const addressErrors = require('./address.errors')
const birthDateErrors = require('./birth.errors')

module.exports = Object.freeze({
  dni: {
    REQUIRED: dniErrors.REQUIRED,
    MINLENGTH: dniErrors.MINLENGTH,
    MAXLENGTH: dniErrors.MAXLENGTH,
    MATCH: dniErrors.MATCH,
  },
  fullname: {
    REQUIRED: fullnameErrors.REQUIRED,
    MINLENGTH: fullnameErrors.MINLENGTH,
    MAXLENGTH: fullnameErrors.MAXLENGTH,
    MATCH: fullnameErrors.MATCH,
  },
  email: {
    REQUIRED: emailErrors.REQUIRED,
    MINLENGTH: emailErrors.MINLENGTH,
    MAXLENGTH: emailErrors.MAXLENGTH,
    MATCH: emailErrors.MATCH,
  },
  phone: {
    REQUIRED: phoneErrors.REQUIRED,
    MINLENGTH: phoneErrors.MINLENGTH,
    MAXLENGTH: phoneErrors.MAXLENGTH,
    MATCH: phoneErrors.MATCH,
  },
  address: {
    REQUIRED: addressErrors.REQUIRED,
    MINLENGTH: addressErrors.MINLENGTH,
    MAXLENGTH: addressErrors.MAXLENGTH,
  },
  birthDate: {
    REQUIRED: birthDateErrors.REQUIRED,
    MINLENGTH: birthDateErrors.MINLENGTH,
    MAXLENGTH: birthDateErrors.MAXLENGTH,
    MATCH: birthDateErrors.MATCH,
  },
  gender: {
    VALID: 'A doctor should have a valid gender',
  },
  city: {
    VALID: 'A doctor should have a valid city',
  },
  occupation: {
    REQUIRED: 'Occupation is required',
    MINLENGTH: 'Occupation must have more or equal than 8 characters',
    MAXLENGTH: 'Occupation must have less or equal than 200 characters',
  },
  resume: {
    REQUIRED: 'Resume is required',
    MINLENGTH: 'Resume must have more or equal than 8 characters',
    MAXLENGTH: 'Resume must have less or equal than 200 characters',
  },
})

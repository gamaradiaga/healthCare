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
  clinic: {
    VALID: 'A doctor should have a valid clinic',
  },
  room: {
    REQUIRED: 'Doctor room is required',
    MATCH: 'Doctor room only accepts digits & must be a valid number [1-100]',
  },
  specialities: {
    MATCH: 'Doctor should have only valid specialities',
  },
  schedule: {
    REQUIRED: 'Doctor schedule is required',
  },
  timetable: {
    REQUIRED: 'Doctor timetable is required',
    MINLENGTH: 'A doctor timetable must have more or equal than 13 characters',
    MAXLENGTH: 'A doctor timetable must have less or equal than 13 characters',
    MATCH: 'Doctor timetable only accepts valid timetable [HH:MM-HH:MM]',
  },
  fee: {
    REQUIRED: 'Doctor fee is required',
    MATCH: 'Doctor fee only accepts digits & must be a valid fee',
  },
})

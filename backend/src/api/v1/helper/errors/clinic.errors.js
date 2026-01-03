const emailErrors = require('./email.errors')
const phoneErrors = require('./phone.errors')
const descriptionErrors = require('./description.errors')

module.exports = Object.freeze({
  clinic: {
    REQUIRED: 'A clinic must have a name',
    MINLENGTH: 'A clinic must have more or equal than 8 characters',
    MAXLENGTH: 'A clinic must have less or equal than 120 characters',
    MATCH:
      'A clinic must have only lowercase letters [a-zA-Z0-9], digits, hyphens & spaces',
  },
  email: {
    REQUIRED: emailErrors.REQUIRED,
    MINLENGTH: emailErrors.MINLENGTH,
    MAXLENGTH: emailErrors.MAXLENGTH,
    MATCH: emailErrors.MATCH,
  },
  description: {
    REQUIRED: descriptionErrors.REQUIRED,
    MINLENGTH: descriptionErrors.MINLENGTH,
    MAXLENGTH: descriptionErrors.MAXLENGTH,
  },
  city: {
    VALID: 'A clinic should have a valid city',
  },
  phone: {
    REQUIRED: phoneErrors.REQUIRED,
    MINLENGTH: phoneErrors.MINLENGTH,
    MAXLENGTH: phoneErrors.MAXLENGTH,
    MATCH: phoneErrors.MATCH,
  },
  rooms: {
    REQUIRED: 'Clinic rooms is required',
    MATCH: 'Clinic rooms only accepts digits & must be a valid number [1-100]',
  },
})

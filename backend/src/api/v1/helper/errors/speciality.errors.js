const descriptionErrors = require('./description.errors')

module.exports = Object.freeze({
  speciality: {
    REQUIRED: 'A speciality must have a name',
    MINLENGTH: 'A speciality must have more or equal than 8 characters',
    MAXLENGTH: 'A speciality must have less or equal than 120 characters',
    MATCH:
      'A speciality must have only lowercase letters [a-zA-Z], hyphens & spaces',
  },
  description: {
    REQUIRED: descriptionErrors.REQUIRED,
    MINLENGTH: descriptionErrors.MINLENGTH,
    MAXLENGTH: descriptionErrors.MAXLENGTH,
  },
})

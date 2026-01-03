const descriptionErrors = require('./description.errors')

module.exports = Object.freeze({
  role: {
    REQUIRED: 'A role must have a name',
    MINLENGTH: 'A role must have more or equal than 5 characters',
    MAXLENGTH: 'A role must have less or equal than 15 characters',
    MATCH: 'A role must have only lowercase letters [a-z]',
  },
  description: {
    REQUIRED: descriptionErrors.REQUIRED,
    MINLENGTH: descriptionErrors.MINLENGTH,
    MAXLENGTH: descriptionErrors.MAXLENGTH,
  },
})

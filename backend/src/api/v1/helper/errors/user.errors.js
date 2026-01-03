const fullnameErrors = require('./fullname.errors')
const emailErrors = require('./email.errors')

module.exports = Object.freeze({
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
  password: {
    REQUIRED: 'Password is required',
    MINLENGTH: 'Password must have more or equal than 8 characters',
    MAXLENGTH: 'Password must have less or equal than 20 characters',
    MATCH:
      'Password must have at least one uppercase, one lowercase, one number and one special character & length between 8-20 characters',
  },
  roles: {
    REQUIRED: 'A minimum roles is required',
    MATCH: 'User should have only valid roles',
  },
})

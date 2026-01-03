const dateTimeErrors = require('./dateTime.errors')

module.exports = Object.freeze({
  dateTime: {
    REQUIRED: dateTimeErrors.REQUIRED,
    MINLENGTH: dateTimeErrors.MINLENGTH,
    MAXLENGTH: dateTimeErrors.MAXLENGTH,
    MATCH: dateTimeErrors.MATCH,
  },
  clinic: {
    REQUIRED: 'Appointment requires a valid clinic',
  },
  doctor: {
    REQUIRED: 'Appointment requires a valid doctor',
  },
  patient: {
    REQUIRED: 'Appointment requires a valid patient',
  },
  status: {
    REQUIRED: 'Appointment requires a valid status',
  },
})

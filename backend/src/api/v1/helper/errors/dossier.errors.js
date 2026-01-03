module.exports = Object.freeze({
  meet: {
    REQUIRED: 'Meet is required',
    MINLENGTH: 'Meet must have more or equal than 10 characters',
    MAXLENGTH: 'Meet must have less or equal than 10 characters',
    MATCH: 'Meet only accepts valid dates [DD/MM/YYYY]',
  },
  basic: {
    REQUIRED: 'Basic information is required',
    MINLENGTH: 'Basic information must have more or equal than 8 characters',
    MAXLENGTH: 'Basic information must have less or equal than 1024 characters',
  },
  symptoms: {
    REQUIRED: 'Symptoms is required',
    MINLENGTH: 'Symptoms must have more or equal than 8 characters',
    MAXLENGTH: 'Symptoms must have less or equal than 1024 characters',
  },
  diagnose: {
    REQUIRED: 'Diagnose is required',
    MINLENGTH: 'Diagnose must have more or equal than 8 characters',
    MAXLENGTH: 'Diagnose must have less or equal than 1024 characters',
  },
  treatment: {
    REQUIRED: 'Treatment is required',
    MINLENGTH: 'Treatment must have more or equal than 8 characters',
    MAXLENGTH: 'Treatment must have less or equal than 1024 characters',
  },
  notes: {
    REQUIRED: 'Notes is required',
    MINLENGTH: 'Notes must have more or equal than 8 characters',
    MAXLENGTH: 'Notes must have less or equal than 1024 characters',
  },
  exams: {
    REQUIRED: 'Exams is required',
    MINLENGTH: 'Exams must have more or equal than 8 characters',
    MAXLENGTH: 'Exams must have less or equal than 1024 characters',
  },
  clinic: {
    VALID: 'A dossier should have a valid clinic',
  },
  doctor: {
    VALID: 'A dossier should have a valid doctor',
  },
  patient: {
    VALID: 'A dossier should have a valid patient',
  },
  nextMeet: {
    MINLENGTH: 'Next meet must have more or equal than 10 characters',
    MAXLENGTH: 'Next meet must have less or equal than 10 characters',
    MATCH: 'Next meet only accepts valid dates [DD/MM/YYYY]',
  },
})

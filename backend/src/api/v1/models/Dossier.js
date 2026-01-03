const mongoose = require('mongoose')
const patterns = require('../helper/patterns')
const errors = require('../helper/errors/dossier.errors')

const dossierSchema = new mongoose.Schema(
  {
    meet: {
      type: Date,
      required: [true, errors.meet.REQUIRED],
      minlength: [10, errors.meet.MINLENGTH],
      maxlength: [10, errors.meet.MAXLENGTH],
      match: [patterns.DNI, errors.meet.MATCH],
    },
    basic: {
      type: String,
      required: [true, errors.basic.REQUIRED],
      minlength: [8, errors.basic.MINLENGTH],
      maxlength: [1024, errors.basic.MAXLENGTH],
    },
    symptoms: {
      type: String,
      required: [true, errors.symptoms.REQUIRED],
      minlength: [8, errors.symptoms.MINLENGTH],
      maxlength: [1024, errors.symptoms.MAXLENGTH],
    },
    diagnose: {
      type: String,
      required: [true, errors.diagnose.REQUIRED],
      minlength: [8, errors.diagnose.MINLENGTH],
      maxlength: [1024, errors.diagnose.MAXLENGTH],
    },
    treatment: {
      type: String,
      required: [true, errors.treatment.REQUIRED],
      minlength: [8, errors.treatment.MINLENGTH],
      maxlength: [1024, errors.treatment.MAXLENGTH],
    },
    notes: {
      type: String,
      required: [true, errors.notes.REQUIRED],
      minlength: [8, errors.notes.MINLENGTH],
      maxlength: [1024, errors.notes.MAXLENGTH],
    },
    exams: {
      type: String,
      required: [true, errors.exams.REQUIRED],
      minlength: [8, errors.exams.MINLENGTH],
      maxlength: [1024, errors.exams.MAXLENGTH],
    },
    clinic: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Clinic',
      required: [true, errors.clinic.VALID],
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: [true, errors.doctor.VALID],
    },
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Patient',
      required: [true, errors.patient.VALID],
    },
    nextMeet: {
      type: Date,
      minlength: [10, errors.nextMeet.MINLENGTH],
      maxlength: [10, errors.nextMeet.MAXLENGTH],
      match: [patterns.DATE, errors.nextMeet.MATCH],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
)

module.exports = mongoose.model('Dossier', dossierSchema)

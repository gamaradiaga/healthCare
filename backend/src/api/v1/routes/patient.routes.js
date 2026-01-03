const { Router } = require('express')
const patientControllers = require('../controllers/patient.controllers')

const router = Router()

router
  .route('/')
  .get(patientControllers.getDocuments)
  .post(patientControllers.setDocument)

router
  .route('/:id')
  .get(patientControllers.getDocument)
  .patch(patientControllers.updateDocument)
  .delete(patientControllers.deleteDocument)

module.exports = router

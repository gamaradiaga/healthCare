const { Router } = require('express')
const appointmentControllers = require('../controllers/appointment.controllers')

const router = Router()

router
  .route('/')
  .get(appointmentControllers.getDocuments)
  .post(appointmentControllers.setDocument)

router
  .route('/:id')
  .get(appointmentControllers.getDocument)
  .patch(appointmentControllers.updateDocument)
  .delete(appointmentControllers.deleteDocument)

module.exports = router

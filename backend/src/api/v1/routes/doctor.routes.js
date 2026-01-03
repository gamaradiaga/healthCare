const { Router } = require('express')
const doctorControllers = require('../controllers/doctor.controllers')

const router = Router()

router
  .route('/')
  .get(doctorControllers.getDocuments)
  .post(doctorControllers.setDocument)

router
  .route('/:id')
  .get(doctorControllers.getDocument)
  .patch(doctorControllers.updateDocument)
  .delete(doctorControllers.deleteDocument)

module.exports = router

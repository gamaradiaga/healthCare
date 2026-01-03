const { Router } = require('express')
const clinicControllers = require('../controllers/clinic.controllers')

const router = Router()

router
  .route('/')
  .get(clinicControllers.getDocuments)
  .post(clinicControllers.setDocument)

router
  .route('/:id')
  .get(clinicControllers.getDocument)
  .patch(clinicControllers.updateDocument)
  .delete(clinicControllers.deleteDocument)

module.exports = router

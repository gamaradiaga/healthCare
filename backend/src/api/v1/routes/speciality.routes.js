const { Router } = require('express')
const specialityControllers = require('../controllers/speciality.controllers')

const router = Router()

router
  .route('/')
  .get(specialityControllers.getDocuments)
  .post(specialityControllers.setDocument)

router
  .route('/:id')
  .get(specialityControllers.getDocument)
  .patch(specialityControllers.updateDocument)
  .delete(specialityControllers.deleteDocument)

module.exports = router

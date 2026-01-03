const { Router } = require('express')
const statusControllers = require('../controllers/status.controllers')

const router = Router()

router
  .route('/')
  .get(statusControllers.getDocuments)
  .post(statusControllers.setDocument)

router
  .route('/:id')
  .get(statusControllers.getDocument)
  .patch(statusControllers.updateDocument)
  .delete(statusControllers.deleteDocument)

module.exports = router

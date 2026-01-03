const { Router } = require('express')
const roleControllers = require('../controllers/role.controllers')

const router = Router()

router
  .route('/')
  .get(roleControllers.getDocuments)
  .post(roleControllers.setDocument)

router
  .route('/:id')
  .get(roleControllers.getDocument)
  .patch(roleControllers.updateDocument)
  .delete(roleControllers.deleteDocument)

module.exports = router

const { Router } = require('express')
const cityControllers = require('../controllers/city.controllers')

const router = Router()

router
  .route('/')
  .get(cityControllers.getDocuments)
  .post(cityControllers.setDocument)

router
  .route('/:id')
  .get(cityControllers.getDocument)
  .patch(cityControllers.updateDocument)
  .delete(cityControllers.deleteDocument)

module.exports = router

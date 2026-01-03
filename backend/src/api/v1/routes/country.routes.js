const { Router } = require('express')
const countryControllers = require('../controllers/country.controllers')

const router = Router()

router
  .route('/')
  .get(countryControllers.getDocuments)
  .post(countryControllers.setDocument)

router
  .route('/:id')
  .get(countryControllers.getDocument)
  .patch(countryControllers.updateDocument)
  .delete(countryControllers.deleteDocument)

module.exports = router

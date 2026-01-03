const { Router } = require('express')
const dossierControllers = require('../controllers/dossier.controllers')

const router = Router()

router
  .route('/')
  .get(dossierControllers.getDocuments)
  .post(dossierControllers.setDocument)

router
  .route('/:id')
  .get(dossierControllers.getDocument)
  .patch(dossierControllers.updateDocument)
  .delete(dossierControllers.deleteDocument)

module.exports = router

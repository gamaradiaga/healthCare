const { Router } = require('express')
const genderControllers = require('../controllers/gender.controllers')
const verifyJWT = require('../../../middlewares/verifyJWT')

const router = Router()

router.use(verifyJWT)

router
  .route('/')
  .get(genderControllers.getDocuments)
  .post(genderControllers.setDocument)

router
  .route('/:id')
  .get(genderControllers.getDocument)
  .patch(genderControllers.updateDocument)
  .delete(genderControllers.deleteDocument)

module.exports = router

const { Router } = require('express')
const multer = require('multer')
const userControllers = require('../controllers/user.controllers')
const { storage, fileFilter } = require('../../../utils/uploadFile')

const router = Router()

const upload = multer({
  storage,
  // dest: 'uploads/profiles',
  limits: { fileSize: 1024 * 1024 * 5 },
  fileFilter,
})

router
  .route('/')
  .get(userControllers.getDocuments)
  .post(userControllers.setDocument)

router
  .route('/:id')
  .get(userControllers.getDocument)
  .patch(userControllers.updateDocument)
  .delete(userControllers.deleteDocument)

router
  .route('/uploads/profile/:id')
  .patch(upload.single('profile'), userControllers.updateProfile)

module.exports = router

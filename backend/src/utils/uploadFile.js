const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({
  destination: path.join(__dirname, '../../uploads/images'),
  filename: (request, file, callback) => {
    callback(null, `${file.originalname}`)
  },
})

const fileFilter = (request, file, callback) => {
  if (
    file.mimetype === 'image/jpg' ||
    file.mimetype === 'image/jpeg' ||
    file.mimetype === 'image/png'
  ) {
    callback(null, true)
  } else {
    callback(null, false)
  }
}

module.exports = { storage, fileFilter }

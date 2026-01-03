const { Router } = require('express')
const path = require('path')

const router = Router()

router.get('^/$|/index(.html)?', (request, response) => {
  response.sendFile(path.join(__dirname, '../../../views/index.html'))
})

module.exports = router

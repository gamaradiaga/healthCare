const path = require('path')

module.exports = (request, response) => {
  response.status(404)
  if (request.accepts('html')) {
    response.sendFile(path.join(__dirname, '../../../views/notFound.html'))
  }
}

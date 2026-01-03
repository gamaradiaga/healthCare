const config = require('./config')
const { DEVELOPMENT } = require('../lib/constants')

const setURI = () => {
  let URI

  if (config.app.ENV === DEVELOPMENT)
    URI = `${config.db.PROTOCOL}://${config.db.USER}:${config.db.PWD}@${config.db.HOST}:${config.db.PORT}/${config.db.NAME}`
  else
    URI = `${config.db.PROTOCOL}://${config.db.USER}:${config.db.PWD}@${config.db.HOST}/${config.db.NAME}`
  return URI
}

module.exports = setURI

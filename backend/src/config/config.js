const dotenv = require('dotenv')
const path = require('path')
const { description, version } = require('../../package.json')
const { DEVELOPMENT, LOCALHOST } = require('../lib/constants')

dotenv.config({ path: path.join(__dirname, '../../.env') })

module.exports = Object.freeze({
  app: {
    NAME: `${description} v${version}`,
    ENV: process.env.NODE_ENV || DEVELOPMENT,
    HOST: process.env.SERVER_HOST || LOCALHOST,
    PORT: parseInt(process.env.SERVER_PORT) || 3427,
  },
  db: {
    HOST:
      process.env.NODE_ENV === DEVELOPMENT
        ? process.env.DB_LOCALHOST
        : process.env.DB_CLOUD,
    PORT: parseInt(process.env.DB_PORT, 10),
    NAME: process.env.DB_NAME,
    USER: process.env.DB_USERNAME,
    PWD: process.env.DB_PASSWORD,
    PROTOCOL:
      process.env.NODE_ENV === DEVELOPMENT
        ? process.env.DB_STD_PROTOCOL
        : process.env.DB_SRV_PROTOCOL,
  },
})

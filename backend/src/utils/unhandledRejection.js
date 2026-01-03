const gracefulShutdown = require('./gracefulShutdown')
const config = require('../config/config').app
const messages = require('../lib/messages').error
const { DEVELOPMENT } = require('../lib/constants')
const errors = require('../lib/errors')

const unhandledRejection = (error, server) => {
  console.log(`\n🧨 ${errors.UNHANDLEDREJECTION.toUpperCase()}!`)
  if (
    error.codeName === errors.AUTHENTICATIONFAILED ||
    error.codeName === errors.ATLASERROR
  )
    console.log(`❌ Error: ${messages.AUTHENTICATIONFAILED}`)
  else if (error.name === errors.MONGOSERVEREERROR)
    console.log(`❌ Error: ${messages.AUTHENTICATIONFAILED}`)
  else if (error.name === errors.MONGOPARSEERROR)
    console.log(`❌ Error: ${messages.MONGOPARSEERROR}`)
  else if (error.name === errors.MONGONETWORKERROR)
    console.log(`❌ Error: ${messages.MONGONETWORKERROR}`)
  else console.log(`❌ Error: ${messages.SERVERERROR}`)
  if (config.ENV === DEVELOPMENT) console.log(`⭕️ Stack: ${error.stack}\n`)
  gracefulShutdown(server)
  process.exit(1)
}

module.exports = unhandledRejection

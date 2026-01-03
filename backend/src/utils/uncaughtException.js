const config = require('../config/config').app
const messages = require('../lib/messages').error
const errors = require('../lib/errors')
const { DEVELOPMENT } = require('../lib/constants')

const uncaughtException = (error) => {
  console.log(`\n🧨 ${errors.UNCAUGHTEXCEPTION.toUpperCase()}!`)
  if (error.code === errors.EADDRINUSE)
    console.log(`❌ Error: ${messages.EADDRINUSE}`)
  else if (error.name === errors.EVALERROR)
    console.log(`❌ Error: ${messages.EVALERROR}`)
  else if (error.name === errors.RANGEERROR)
    console.log(`❌ Error: ${messages.RANGEERROR}`)
  else if (error.name === errors.REFERENCEERROR)
    console.log(`❌ Error: ${messages.REFERENCEERROR}`)
  else if (error.name === errors.SYNTAXERROR)
    console.log(`❌ Error: ${messages.SYNTAXERROR}`)
  else if (error.name === errors.TYPEERROR)
    console.log(`❌ Error: ${messages.TYPEERROR}`)
  else console.log(`❌ Error: ${messages.SERVERERROR}`)
  if (config.ENV === DEVELOPMENT) console.log(`⭕️ Stack: ${error.stack}\n`)
  process.exit(1)
}

module.exports = uncaughtException

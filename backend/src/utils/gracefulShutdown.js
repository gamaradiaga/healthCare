const mongoose = require('mongoose')
const state = require('../lib/mongoReadyState')
const messages = require('../lib/messages')

const gracefulShutdown = (server) => {
  if (server.address()) {
    server.close()
    console.log(`\n${messages.app.CLOSED}`)
    if (mongoose.connection.readyState === state.CONNECTED) {
      mongoose.connection.close()
      console.log(`${messages.db.CLOSED}`)
    }
    console.log(messages.app.GOODBYE)
    process.exit(0)
  }
}

module.exports = gracefulShutdown

const mongoose = require('mongoose')
const setURI = require('./setURI')
const messages = require('../lib/messages')
const { logs } = require('../middlewares/logger')
const { CLOSE, CONNECTED, ERROR } = require('../lib/constants')

mongoose.Promise = global.Promise

const connectToDatabase = async () => {
  const URI = setURI()
  const onConnected = () => console.log(`${messages.db.CONNECTED}\n`)
  const onClose = () => console.log(messages.db.CLOSED)
  const onError = (error) =>
    logs(`${error.code}\t${error.name}\t${error.message}`, 'mongoDB.log')

  mongoose.connection.on(CONNECTED, onConnected)
  mongoose.connection.on(CLOSE, onClose)
  mongoose.connection.on(ERROR, onError)

  await mongoose.connect(URI)
}

module.exports = connectToDatabase

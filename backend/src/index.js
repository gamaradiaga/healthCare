const appExpress = require('./app')
const config = require('./config/config')
const gracefulShutdown = require('./utils/gracefulShutdown')
const unhandledRejection = require('./utils/unhandledRejection')
const messages = require('./lib/messages').app
const errors = require('./lib/errors')
const signals = require('./lib/signals')
const replaceText = require('./utils/replaceText')

const NAMEMSG = replaceText(messages.NAME, '<APPNAME>', config.app.NAME)
const ENVMSG = replaceText(messages.ENV, '<ENV>', config.app.ENV)
const SERVER = `${config.app.HOST}:${config.app.PORT}`
const UPMSG = replaceText(messages.UP, '<SERVER>', SERVER)

const onServerListening = () => {
  console.log(`\n${NAMEMSG}\n${ENVMSG}\n${UPMSG}`)
}

const server = appExpress.listen(
  config.app.PORT,
  config.app.HOST,
  onServerListening,
)

const SIGNALS = [
  signals.SIGBREAK,
  signals.SIGINT,
  signals.SIGQUIT,
  signals.SIGTERM,
]
SIGNALS.forEach((signal) => process.on(signal, () => gracefulShutdown(server)))

process.on(errors.UNHANDLEDREJECTION, (error) =>
  unhandledRejection(error, server),
)

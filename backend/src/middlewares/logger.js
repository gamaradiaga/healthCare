const { format } = require('date-fns')
const { v4: uuid } = require('uuid')
const fs = require('fs')
const path = require('path')
const catchAsync = require('./catchAsync')

const logs = catchAsync(async (message, logFile) => {
  const date = format(new Date(), 'dd-MM-yyyy\tHH:mm:ss')
  const log = `${date}\t${uuid()}\t${message}\n`
  if (!fs.existsSync(path.join(__dirname, '../../logs'))) {
    await fs.promises.mkdir(path.join(__dirname, '../../logs'))
  }
  await fs.promises.appendFile(path.join(__dirname, '../../logs', logFile), log)
})

const logger = (request, response, next) => {
  logs(
    `${request.method}\t${request.url}\t${request.status}\t${request.headers.origin}`,
    'requests.log',
  )
  next()
}

module.exports = { logs, logger }

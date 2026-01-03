const formatToDate = (strDate) =>
  `${strDate.substring(3, 5)}/${strDate.substring(0, 2)}/${strDate.substring(6)}`

module.exports = formatToDate

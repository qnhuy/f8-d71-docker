const { HTTP_CODE } = require('../configs/constants')

function notFoundHandler(req, res) {
  res.error(`Cannot ${req.method} ${req.url}`, HTTP_CODE.NOT_FOUND)
}

module.exports = notFoundHandler

const { HTTP_CODE } = require('../configs/constants')

function errorHandler(error, req, res, next) {
  res.error('Server error', HTTP_CODE.SERVER_ERROR, String(error))
}

module.exports = errorHandler

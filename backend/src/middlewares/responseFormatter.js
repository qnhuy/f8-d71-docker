const { HTTP_CODE } = require('../configs/constants')

function responseFormatter(_, res, next) {
	res.success = (
		data = null,
		message = null,
		status = HTTP_CODE.OK,
		rest = {},
	) => {
		res.status(status).json({ status: 'success', data, message, ...rest })
	}

	res.paginate = (rows, pagination) => {
		res.success(rows, null, HTTP_CODE.OK, { pagination })
	}

	res.error = (
		message = null,
		status = HTTP_CODE.SERVER_ERROR,
		error = null,
	) => {
		res.status(status).json({ status: 'error', message, error })
	}

	res.unauthorized = () => {
		res.error('Unauthorized', HTTP_CODE.UNAUTHORIZED)
	}

	res.notFound = () => {
		res.error('Resource not found', HTTP_CODE.NOT_FOUND)
	}

	res.forbidden = () => {
		res.error('Forbidden', HTTP_CODE.FORBIDDEN)
	}

	next()
}

module.exports = responseFormatter

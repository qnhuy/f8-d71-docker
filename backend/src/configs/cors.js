const { CLIENT_URL } = require('./constants')

const cors = {
	origin: CLIENT_URL || '*',
}

module.exports = cors

const constants = {
	// server port
	PORT: process.env.PORT || 3000,
	CLIENT_URL: process.env.CLIENT_URL || '*',

	DB: {
		HOST: process.env.DB_HOST,
		PORT: process.env.DB_PORT,
		USER: process.env.DB_USER,
		PASS: process.env.DB_PASS,
		NAME: process.env.DB_NAME,
	},

	HTTP_CODE: {
		OK: 200,
		CREATED: 201,
		NO_CONTENT: 204,
		BAD_REQUEST: 400,
		UNAUTHORIZED: 401,
		FORBIDDEN: 403,
		NOT_FOUND: 404,
		CONFLICT: 409,
		UNPROCESSABLE_ENTITY: 422,
		TOO_MANY_REQURESTS: 429,
		SERVER_ERROR: 500,
	},

	SALT_ROUNDS: 10,

	JWT: {
		AUTH_SECRET: process.env.JWT_AUTH_SECRET,
		AUTH_SECRET_EXPIRES: +process.env.JWT_AUTH_SECRET_EXPIRES || 60 * 60 * 2, // 1 hour
		AUTH_REFRESH_EXPIRES:
			+process.env.JWT_AUTH_REFRESH_EXPIRES || 60 * 60 * 24 * 7, // 7 days
	},

	PAGINATION: {
		DEFAULT_PAGE: 1,
		DEFAULT_LIMIT: 10,
	},
}

module.exports = constants

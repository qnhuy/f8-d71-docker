const { HTTP_CODE } = require('../configs/constants')
const prisma = require('../libs/prisma.lib')

class HealthController {
	checkBackend(req, res) {
		res.success(null, 'Backend is running')
	}

	async checkHealth(req, res) {
		try {
			await prisma.$queryRaw`SELECT 1`
			res.success(null, 'Health check passed')
		} catch (error) {
			res.error(
				'Health check failed',
				HTTP_CODE.SERVER_ERROR,
				String(error),
			)
		}
	}
}

module.exports = new HealthController()

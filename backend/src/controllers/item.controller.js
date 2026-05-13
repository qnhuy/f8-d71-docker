const { HTTP_CODE } = require('../configs/constants')
const prisma = require('../libs/prisma.lib')

class ItemController {
	async findAll(req, res) {
		const items = await prisma.item.findMany()
		res.success(items)
	}

	async create(req, res) {
		const { name, price, stock } = req.body
		
		const hasName = typeof name === 'string' && name.trim().length > 0
		const hasPrice = Number.isFinite(price)
		const hasStock = Number.isFinite(stock)
		if (!hasName || !hasPrice || !hasStock) {
			return res.error('Missing required fields', HTTP_CODE.BAD_REQUEST)
		}

		const newItem = await prisma.item.create({
			data: { name: name.trim(), price, stock },
		})
		res.success(newItem, null, HTTP_CODE.CREATED)
	}
}

module.exports = new ItemController()

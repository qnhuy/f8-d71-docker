const { PrismaMariaDb } = require('@prisma/adapter-mariadb')
const { PrismaClient } = require('../../generated/prisma')
const { DB } = require('../configs/constants')

const adapter = new PrismaMariaDb({
	host: DB.HOST,
	port: DB.PORT,
	user: DB.USER,
	password: DB.PASS,
	database: DB.NAME,
})

const prisma = new PrismaClient({ adapter })
module.exports = prisma

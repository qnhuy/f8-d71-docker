const router = require('express').Router()
const healthController = require('../controllers/health.controller')
const itemController = require('../controllers/item.controller')

router.get('/', healthController.checkBackend)
router.get('/health', healthController.checkHealth)
router.get('/items', itemController.findAll)
router.post('/items', itemController.create)

module.exports = router

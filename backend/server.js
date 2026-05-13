require('dotenv').config()
require('./polyfill')

const express = require('express');
const cors = require('cors')

const apiCors = require('./src/configs/cors')
const responseFormatter = require('./src/middlewares/responseFormatter')
const notFoundHandler = require('./src/middlewares/notFoundHandler')
const errorHandler = require('./src/middlewares/errorHandler');
const { PORT } = require('./src/configs/constants');
const appRouter = require('./src/routes')

const app = express();

// middleware
app.use(cors(apiCors))
app.use(express.json())
app.use(responseFormatter)

// router
app.use('/api', appRouter)

// error handling
app.use(notFoundHandler)
app.use(errorHandler)

app.listen(PORT, () => {
	console.log(`App listening at port ${PORT}`);
});

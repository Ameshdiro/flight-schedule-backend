// Minimal app for testing endpoints without starting the server
const express = require('express')
const flights = require('./routes/flights')
const auth = require('./routes/auth')
const app = express()
app.use(express.json())
app.use('/api/auth', auth)
app.use('/api/flights', flights)
module.exports = app

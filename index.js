const express = require('express')
const app = express()
const dotenv = require('dotenv')
const connectdb = require('./config/db.js')
const routes = require('./routes/routes')
const mongoose = require('mongoose')
dotenv.config({ path: './config/config.env' })
const PORT = process.env.PORT || 8080
app.use(express.json())
app.use('/api/', routes)
connectdb()
app.listen(PORT, () => {
    console.log(`server is startred ${PORT}`)
})
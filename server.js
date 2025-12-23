const express = require('express')
const connectDB = require('./database/db')
const router = require('./router/router')

const app = express()
const port = 3000

// database connect
connectDB()

// middlewhere
app.use(express.json())
app.use('/api', router)


app.listen(port, ()=>{
    console.log(`server is running port = ${port}`)
})
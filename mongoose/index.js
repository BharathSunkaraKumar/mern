import express from 'express'
import connectDB from './db/connectDB.js'
import {insertManyDoc} from './models/Movies.js'

const app = express()
const port = process.env.PORT || 8000
const DATABASE_URL = process.env.DATABASE_URL || "mongodb://127.0.0.1:27017/movies" 

connectDB(DATABASE_URL)
insertManyDoc('68ba9a41c71f7c8924eac93f')

app.listen(port, ()=> console.log(`server running on port: ${port}`))


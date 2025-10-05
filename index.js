import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv/config'
import {router} from './routers/task.js'
import cors from 'cors'

const url = process.env.MONGO_URL;

const app = express()


await mongoose.connect(url).then(() => {
    console.log("connection established")
}).catch((err) => {
    console.log(err)
}) 



app.use(cors())
app.use(express.json());

app.use('/',router)
app.use((req, res) => {
    res.status(404).json({message : "route is no found"})
})

app.listen(5002, () => {
    console.log("server is listening")
});
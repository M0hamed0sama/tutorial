import mongoose, { model } from 'mongoose'
const {Schema} = mongoose
const schema = new Schema({
    task: String,
    time:String,
})

const Task = model('Task', schema)

export {
    Task
}
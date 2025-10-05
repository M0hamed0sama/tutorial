import express from 'express'
import mongoose from 'mongoose'

import {Task} from '../models/shcema.js'

const getTasks = async(req, res) => {
    res.json({status:"success",tasks:await Task.find()},)
}
const addTask = async (req, res) => {
    // const something = req.body
    await Task.insertOne(req.body)
    res.json({status:"sucess",tasks:await Task.find()})
}
const updateTask = async (req, res) => {
    const id = req.params.task
    await Task.updateOne({_id :id},req.body)    
    res.json({status:"success",tasks: await Task.find()})
    
}
const deleteTask = async (req, res) => {
    const id = req.params.task
    await Task.deleteOne({ _id: id });
    res.json({status : 'success'})
}
export  {
    getTasks,
    addTask,
    updateTask,
    deleteTask
}
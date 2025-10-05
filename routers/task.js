import express from 'express'
import * as controller from  '../controller/controllers.js'

const router = express.Router()

router
    .get('/', controller.getTasks)
    .post('/', controller.addTask)
    .patch('/:task', controller.updateTask)
    .delete('/:task', controller.deleteTask)

export {
    router
}
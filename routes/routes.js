const express = require('express')
const controllers = require('../controllers/employeecontroller.js')
const routes = express.Router()
routes.post('/employee/register', controllers.createUser)
routes.get('/employee/data', controllers.getEmployees)
routes.patch('/employee/update/:id', controllers.UpdateEmployees)
routes.delete('/employee/delete/:id', controllers.deleteEmployees)

module.exports = routes
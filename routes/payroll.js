const express = require('express')
const controllers = require('../controllers/payroll.js')
const routes = express.Router()
routes.get('/showPayroll', controllers.GetPayrol)
routes.post('/createPayroll', controllers.AddPayrol)
routes.patch('/updatePayroll/:ids', controllers.UpdatePayrol)
routes.delete('/deletePayroll/:ids', controllers.DeletePayrol)
module.exports=routes
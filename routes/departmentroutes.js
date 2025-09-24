const express=require('express')
const controllers=require('../controllers/department.js')
const routes=express.Router()
routes.get('/showDepartment',controllers.findDepartment)
routes.post('/createDepartment',controllers.createDepartment)
routes.patch('/updateDepartment/:ids',controllers.updateDepartment)
routes.delete('/deleteDepartment/:ids',controllers.deleteDepartment)
module.exports=routes
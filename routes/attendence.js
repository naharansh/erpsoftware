const express=require('express')
const controllers=require('../controllers/attendence')
const routes=express.Router()
routes.get('/showAttendence',controllers.Alldata)
routes.post('/createAttendence',controllers.CreateData)
routes.patch('/updateAttendence/:ids',controllers.UpdateData)
routes.delete('/deleteAttendence/:ids',controllers.deleteData)
module.exports=routes
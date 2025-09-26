const express=require('express')
const routers=express.Router()
const controls=require('../controllers/Leave.js')
routers.get('/allLeaves',controls.FindLeave)
routers.post('/createLeaves',controls.GenerateLeave)
routers.delete('/deleteLeaves/:ids',controls.DeleteLeave)
routers.patch('/updateLeaves/:ids',controls.UpdateLeave)
module.exports=routers;
const express=require('express')
const routers=express.Router()
const controls=require('../controllers/jobcontroller.js')
routers.get('/allJobs',controls.GetJobs)
routers.post('/createJobs',controls.Addjobs)
routers.delete('/deleteJobs/:ids',controls.DeleteJons)
routers.patch('/updateUser/:ids',controls.UpdateJobs)
module.exports=routers;
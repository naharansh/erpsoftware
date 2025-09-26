const express=require('express')
const controllers=require('../controllers/recruement')
const routes=express.Router()
routes.get('/showRecurment',controllers.Findrecurments)
routes.post('/createRecurment',controllers.Addrecurments)
routes.patch('/updateRecurment/:ids',controllers.Updaterecurments)
routes.delete('/deleteRecurment/:ids',controllers.Removerecurments)
module.exports=routes

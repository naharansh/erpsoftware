const express=require('express')
const controllers=require('../controllers/performance')
const routes=express.Router()
routes.get('/showPerformance',controllers.ShowPerformance)
routes.post('/createPerformance',controllers.genratedPerformance)
routes.patch('/updatePerformance/:ids',controllers.UpdatePerformance)
routes.delete('/deletePerformance/:ids',controllers.DeletePerformance)
module.exports=routes

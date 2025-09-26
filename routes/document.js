const express=require('express')
const controllers=require('../controllers/documents')
const routes=express.Router()
routes.get('/showDocuments',controllers.getDocuments)
routes.post('/createDocuments',controllers.creteDocuments)
routes.patch('/updateDocuments/:ids',controllers.updateDocuments)
routes.delete('/deleteDocuments/:ids',controllers.deleteDocument)
module.exports=routes

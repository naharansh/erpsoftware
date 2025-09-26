const documents = require('../modules/hrmodule/document.js')
exports.creteDocuments = async (req, res) => {
    try {
        console.log(req.body)
        if (!req.body) {
            return res.status(505).json({
                status: 'error',
                message: 'we should be required data'
            })
        }
        const result = await documents.create(req.body)
        console.log(result)
        res.status(200).json({
            status: 'success',
            result
        })
    } catch (error) {
        res.status(505).json({
            status: 'error',
            error: error.message
        })
    }
}
exports.getDocuments=async (req,res) => {
    try{
        const result=await documents.find().populate('employee_id')
        console.log(result)
        if(result.length === 0)
        {
           return res.status(505).json({
                status:'error',
                message:'documents are not found'
            })
        }
        res.status(200).json({
            status:'success',
            result
        })
    }catch(error)
    {
         res.status(505).json({
            status: 'error',
            error: error.message
        })
    }    
}
exports.updateDocuments=async (req,res) => {
    try {
    if(!req.body)
    {
        return res.status(505).json({
                status:'error',
                message:'documents are not found'
            })
    }
        const {ids}=req.params
        console.log(ids)
        // console.log()
        const result=await documents.findByIdAndUpdate(ids,req.body,{new :true,runValidators:true})
        console.log(result)
        res.status(200).json({
            status:'error',
            result
        })

    }catch(error)
    {
        res.status(505).json({
                status:'error',
                message:error.message
            })
    }
}
exports.deleteDocument=async (req,res) => {
    try
        {
            const {ids}=req.params
            const result=await documents.findByIdAndDelete(ids)
            res.status(202).json({
                status:'success',
                result:null
            })
        }catch(error)
        {
            res.status(505).json({
                  status:'error',
                message:error.message
            })
        }    
}
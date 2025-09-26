const moduled = require('../modules/hrmodule/performance')
exports.genratedPerformance = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(505).json({
                status: 'error',
                message: 'all fields are required'
            })
        }
        const result = await moduled.create(req.body)
        res.status(200).json({
            status: 'success',
            result
        })
    }
    catch (error) {
        res.status(505).json({
            status: 'error',
            message: error.message
        })
    }

}
exports.ShowPerformance = async (req, res) => {
    try {
        const result = await moduled.find().populate('employee_id')
        if (result.length === 0) {
            return res.status(505).json({
                status: 'error',
                message: 'performance is does not find'
            })
        }
        res.status(200).json({
            status: 'success',
            result
        })
    } catch (error) {
             return res.status(505).json({
                status: 'error',
                message:error.message
            })
    }
}
exports.UpdatePerformance=async (req,res) => {
    try{
    const {ids}=req.params
    if(!req.body)
    {
         return res.status(505).json({
                status: 'error',
                message: 'performance  field cannot be updated'
            }) 
    }
    const  result=await moduled.findByIdAndUpdate(ids,req.body,{new:true,runValidators:true}) 
    res.status(200).json({
            status: 'success',
            result
        })
    }
     catch (error) {
             return res.status(505).json({
                status: 'error',
                message:error.message
            })
    }
}
exports.DeletePerformance=async (req,res) => {
    try
    {
        const {ids} =req.params
        const result=await moduled.findByIdAndDelete(ids)
        res.status(200).json({
            status: 'success',
            result
        })
    } 
    catch (error) {
             return res.status(505).json({
                status: 'error',
                message:error.message
            })
    }  
}
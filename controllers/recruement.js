const controllers = require('../modules/hrmodule/recurment.js')
exports.Addrecurments = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(585).json({
                status: 'error',
                message: 'fields is required'
            })
        }
        const result = await controllers.create(req.body)
        res.status(200).json({
            status: 'success',
            result
        })
    }
    catch (err) {
        res.status(585).json({
            status: 'error',
            message: err.message
        })
    }
}
exports.Removerecurments = async (req, res) => {
    try {
        const { ids } = req.params
        const result = await controllers.findByIdAndDelete(ids)
        res.status(200).json({
            status: 'success',
            result
        })
    }
    catch (error) {
        res.status(585).json({
            status: 'error',
            error: err.message
        })
    }
}
exports.Updaterecurments = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(505).json({
                status: 'error',
                message: 'field cannot be updated'
            })
        }
        const { ids } = req.params;
        const result = await controllers.findByIdAndUpdate(ids, req.body, { new: true, runValidators: true })
        res.status(200).json({
            status: 'success',
            result
        })
    } catch (error) {
             res.status(505).json({
                status: 'error',
                message: error.message
            })
    }
}
exports.Findrecurments=async (req,res) => {
    try
    {
        const result=await controllers.find()
        console.log(result)
        if(result.length === 0)
        {
                return res.status(585).json({
                    status:'error',
                    message:'some error is occured'
                })
        }
        res.status(200).json({
            status:'success',
            result
        })
    }catch(err)
    {
        res.status(585).json({
            status:'error',
            message:err.message
        })
    }   
}
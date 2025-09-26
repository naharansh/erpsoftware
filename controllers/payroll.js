const modules = require('../modules/hrmodule/payroll.js')
exports.AddPayrol = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(505).json({
                status: 'error',
                message: 'All fields are required'
            })
        }
        const result = await modules.create(req.body)
        res.status(200).json({
            status: 'success',
            result
        })
    }
    catch (error) {

        return res.status(505).json({
            status: 'error',
            message: error.message
        })
    }
}
exports.GetPayrol = async (req, res) => {
    try {
        const result = await modules.find().populate('employee_id')
        if (result.length === 0) {
            return res.status(505).json({
                status: 'error',
                message: "Payrol details are not found"
            })
        }
        res.status(200).json({
            status: 'success',
            result
        })
    } catch (err) {
        res.status(505).json({
            status: 'error',
            message: err.message
        })
    }
}
exports.UpdatePayrol = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(585).json({
                status: 'error',
                message: 'fields are not found'
            })
        }
        const { ids } = req.params
        const result = await modules.findByIdAndUpdate(ids, req.body, { new: true, runValidators: true })
        console.log(ids)
        res.status(200).json({
            status: 'success',
            result
        })
    } catch (error) {
        res.status(585).json({
            status: 'error',
            message: error.message
        })
    }
}
exports.DeletePayrol = async (req, res) => {
    try {
            const {ids} =req.params
            const result=await modules.findByIdAndDelete(ids)
            res.status(200).json({
                status:'success',
                result
            })
    }catch(error)
    {
        res.status(585).json({
            status:'error',
            err:error.message
        })
    }    
}
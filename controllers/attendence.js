const aSchema = require('../modules/hrmodule/attendence.js')
exports.Alldata = async (req, res) => {
    try {

        const result = await aSchema.find()
         if(result.length === 0)
        {
                return res.status(585).json({
                    status:'error',
                    message:'some error is occured'
                })
        }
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
exports.CreateData = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(505).json({
                status: 'error',
                message: 'All fields are required'
            })
        }
        const result = await aSchema.create(req.body)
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
exports.deleteData = async (req, res) => {
    try {
        const result = await aSchema.findByIdAndDelete(req.params.ids)
        res.status(200).json({
            status: 'success',
            message: 'attendence is deleted'
        })
    } catch (error) {
        res.status(505).json({
            status: 'error',
            message: error.message
        })
    }
}
exports.UpdateData = async (req, res) => {
    try {
        const { ids } = req.params
        if (!req.body) {
            return res.status(505).json({
                status: 'error',
                message: 'All fields are required'
            })
        }
        const result = await aSchema.findByIdAndUpdate(ids, req.body, { new: true, runValidators: true })
        res.status(200).json({
            status: 'success',
            message: 'attendence is deleted'
        })
    } catch (error) {
        res.status(505).json({
            status: 'error',
            message: error.message
        })
    }
}
const leaves = require('../modules/hrmodule/leave')
exports.GenerateLeave = async (req, res) => {

    try {
        if (!req.body.START_DATE || !req.body.END_DATE || !req.body.status || !req.body.reason || !req.body.Type) {
            return res.status(505).json({
                status: 'error',
                error: `${req.body} is required`
            })
        }
        const generate = await leaves.create(req.body)
        res.json({
            status: 'success',
            generate
        })
    }
    catch (error) {
        res.status(505).json({
            status: 'error',
            errors: error.message
        })
    }
}
exports.FindLeave = async (req, res) => {
    try {
        const findData = await leaves.find().populate('employee_id')
        console.log(findData)
        if (findData.length === 0) {
            return res.status(505).json({
                status: 'error',
                message: 'data is not find'
            })
        }
        res.status(200).json({
            status:'success',
            findData
        })
    }
    catch (error) {
        res.status(505).json({
            status: 'error',
            message: error.message
        })
    }
}
exports.DeleteLeave = async (req, res) => {
    try {
        const { ids } = req.params
        const result = await schema.findByIdAndDelete(ids)
        res.status(202).json({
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
exports.UpdateLeave = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(505).json({
                status: 'error',
                error: `${req.body} is required`
            })
        }
        const {ids}=req.params;
        const result=await leaves.findByIdAndUpdate(ids,req.body,{new:true,runValidators:true})
        res.status(505).json({
             status: 'success',
              result
        })
    } catch (error) {
             return res.status(505).json({
                status: 'error',
                error:error.message
            })
    }
}
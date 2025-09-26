const schema = require('../modules/hrmodule/jobs.js')
exports.Addjobs = async (req, res) => {
    try {
        const job = await schema.create(req.body)
        if (!req.body) {
            return res.status(505).json({
                status: 'error',
                message: 'All fields are required'
            })
        }
        res.status(200).json({
            message: 'success',
            job
        })
    }
    catch (err) {
        res.status(505).json({
            message: 'error',
            message: err.message
        })
    }
}
exports.GetJobs = async (req, res) => {
    try {
        const allJobs = await schema.find()
        res.status(200).json({
            message: 'success',
            allJobs
        })

    } catch (error) {
        res.status(505).json({
            status: 'error',
            message: error.message
        })
    }
}
exports.DeleteJons = async (req, res) => {
    try {
        const { ids } = req.params;
        const result = await schema.findByIdAndDelete(ids)
        res.status(202).json({
            status: 'success',
            message: 'user is deleted successfully'
        })
    } catch (error) {
        res.status(505).json({
            status: 'error',
            message: error.message
        })
    }

}
exports.UpdateJobs = async (req, res) => {
    try {
        const { ids } = req.params
        if (!req.body) {
            return res.status(505).json({
                status: 'error',
                message: 'All fields are required'
            })
        }
        const result = await schema.findByIdAndUpdate(ids, req.body, { new: true, runValidators: true })
        console.log(result)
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
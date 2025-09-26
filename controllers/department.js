const depart = require('../modules/hrmodule/departmentmodule.js')
exports.createDepartment = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(505).json({
                status: 'error',
                message: 'All fields are required'
            })
        }
        const data = await depart.create(req.body)
        res.status(200).json({
            success: 'success',
            data
        })
    }
    catch (err) {
        res.status(505).json({
            message: 'error',
            err
        })
    }

}
exports.findDepartment = async (req, res) => {
    try {
        const data = await depart.find()
         if(data.length === 0)
        {
                return res.status(585).json({
                    status:'error',
                    message:'some error is occured'
                })
        }
        res.status(200).json({
            success: 'success',
            data
        })
    }
    catch (err) {
        res.status(505).json({
            message: 'error',
            err
        })
    }
}
exports.updateDepartment = async (req, res) => {
    try {
        const { ids } = req.params
          if (!req.body) {
            return res.status(505).json({
                status: 'error',
                message: 'All fields are required'
            })
        }
        console.log(ids)
        const result = await depart.findByIdAndUpdate(ids, req.body, {
            new: true,   // return the updated doc
            runValidators: true
        })
        res.status(200).json({
            status: 'success',
            result
        })
    }
    catch (error) {
        res.status(505).json({
            message: 'error',
            err
        })
    }
}
exports.deleteDepartment = async (req, res) => {
    try {
        const { ids } = req.params
        const user = await depart.findByIdAndDelete(ids)
        res.status(204).json({
            status: 'success',
            user: null
        })
    }
    catch (error) {
        res.status(505).json({
            message: 'error',
            err
        })
    }
}
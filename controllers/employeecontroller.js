const modules = require('../modules/hrmodule/module.js')

exports.createUser = async (req, res) => {
        try {
                if (!req.body) {
                        return res.status(505).json({
                                status: 'error',
                                message: 'All fields are required'
                        })
                }
                const employee = await modules.create(req.body)
                console.log(employee)
                res.status(200).json({
                        success: 'success',
                        employee
                })
        } catch (error) {
                console.log(error)
        }
}

exports.getEmployees = async (req, res) => {
        try {
                const data = await modules.find().select('-__v').populate('department').populate('Jobs')
                 if(result.length === 0)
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
        catch (error) {
                console.log(error)
        }

}
exports.UpdateEmployees = async (req, res) => {
        try {
                const { id } = req.params;
                if (!req.body) {
                        return res.status(505).json({
                                status: 'error',
                                message: 'All fields are required'
                        })
                }
                const updatedEmployee = await modules.findByIdAndUpdate(id, req.body, {
                        new: true,   // return the updated doc
                        runValidators: true
                });
                res.status(200).json({
                        success: 'success',
                        updatedEmployee
                })
        }
        catch (err) {
                console.log(err)
        }

}
exports.deleteEmployees = async (req, res) => {
        try {
                const { id } = req.params
                const deleteUser = await modules.findByIdAndDelete(id)
                console.log(deleteUser)
                res.status(204).json({
                        success: 'success',
                        data: ''
                })
        }
        catch (error) {
                console.log(error)
        }
}
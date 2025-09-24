const modules = require('../modules/hrmodule/module.js')
const depart = require('../modules/hrmodule/departmentmodule.js')
exports.createUser = async (req, res) => {
        try {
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
exports.createDepartment = async (req, res) => {
        const data = await depart.create(req.body)
        res.status(200).json({
                success: 'success',
                data
        })

}
exports.getEmployees = async (req, res) => {
        try {
                const data = await modules.find().select('-__v').populate('department')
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
                        success:'success',
                        data:''
                })
        }
        catch (error) {
                console.log(error)
        }
}
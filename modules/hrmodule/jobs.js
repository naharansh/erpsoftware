const mongoose = require('mongoose')
const validation = require('validator')
const Jobs_Schema = new mongoose.Schema({
    Job_name: {
        type: String,
        required: [true, 'Job_name is required'],
        unique: true

    },
    Min_Salery: {
        type: Number,
        required: [true, 'Min_salery is required'],
        validator: {
            validate: (val) => validation.isDecimal(val),
            message: 'Min_salery should be in the decimal form'
        }
    },
    Max_Salery: {
        type: Number,
        required: [true, 'Max_salery is required'],
        validator: {
            validate: (val) => validation.isDecimal(val),
            message: 'Max_Salery is should be in the decimal form'
        }
    }
}, {
    versionKey: false
})
const Jobs = mongoose.model('Jobs', Jobs_Schema)
module.exports = Jobs;
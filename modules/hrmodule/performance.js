const mongoose = require('mongoose')
const validation = require('validator')
const Performance = new mongoose.Schema({
    Review_Date: {
        type: Date,
        default:new Date().now
    },
    Ratings: {
        type: Number,
    },
    period_start: {
        type: Date,
        required: [true, 'starting time period is requried'],

    },
    period_end: {
        type: Date,
        required: [true, 'ending period is requried'],
        validate: {
            validator: (val) => val <= new Date(),
            message: 'period_start cannot be a future date'
        }
    },
    comments: {
        type: String,
        required: [true, 'comments is required'],
        trim: true,
        minlength: [3, 'minimum three chacters are required'],


    },
    increment_amount: {
        type: Number,
        required: [true, 'Salery is required'],
        validatior: {
            validator: (val) => validation.isDecimal(val),
            message: 'salery must be an floating value'
        }

    },
    increment_effective_date: {
        type: Date,
        required: [true, 'ending period is requried'],
    },
    employee_id:{
        type:mongoose.Types.ObjectId,
        ref:'employee'
    }
})
const modalss=mongoose.model('performance',Performance)
module.exports=modalss;
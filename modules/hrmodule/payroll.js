const mongoose = require('mongoose')
const validation = require('validator')
const payroll = mongoose.Schema({
    basic_salery: {
        type: Number,
        required: [true, 'basic_salery is required'],
        validatior: {
            validator: (val) => validation.isDecimal(val),
            message: 'basic_salery must be an floating value'
        }

    },
    payment_date: {
        type: Date,
        required: [true, 'payments is required'],

    },
    net_salery: {
        type: Number,
        required: [true, 'net_salery is required'],
        validate: {
            validatior: (val) => validation.isDecimal(val),
            message: 'it should be in the decimal form'
        }
    },
    allowences: {
        type: Number,
        required: [true, 'allowences is required'],
        validate: {
            validatior: (val) => validation.isDecimal(val),
            message: 'it should be in the decimal form'
        },
        default:0.0,

    }
})
const payrolls=mongoose.model('payroll',payroll)
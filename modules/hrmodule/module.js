const mongoose = require('mongoose')
const validation = require('validator')
const Employee = new mongoose.Schema({
    Employee_Name: {
        type: String,
        required: [true, 'employee_name is required'],
        minLength: [3, 'at least 3 length character is required '],
        validate: {
            validator: (val) => validation.isAlpha(val, 'en-US', { ignore: ' ' }),
            message: 'Name should only contain alphabets'
        }

    },
    email: {
        type: String,
        required: [true, 'email is required'],
        unique: [true, 'email should be unique'],
        validate: {
            validator: (val) => validation.isEmail(val),
            message: 'Please enter a valid email address'
        },
        unique: true

    },
    DateofBirth: {
        type: Date,
        required: [true, 'dateofbirth is required'],

    },
    PhoneNo: {
        type: String,
        unique: true,
        maxlength: [10, "phone number cannot exceeds the 10 length"],
        minLength: [10, 'phone number cannot be less than 10']
    },
    Hire_date: {
        type: Date,
        default: new Date(),

    },
    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Department'
    },
    salery: {
        type: Number,
        required: [true, 'Salery is required'],
        validatior: {
            validator: (val) => validation.isDecimal(val),
            message: 'salery must be an floating value'
        }

    },
    address: {
        type: String,
        required: true,

    },
    status: {
        type: String,
        enum: {
            values: ['active', 'inactive', 'pending', 'reteried'], // Allowed values
            message: '{VALUE} is not a valid status' // Custom error message
        },
        default: 'active',
        required: [true, 'status is required'],

    },
    Jobs:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Jobs'
    }

})

module.exports = mongoose.model('employee', Employee)
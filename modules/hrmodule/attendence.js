const mongoose = require('mongoose')
const validation = require('validator')
const Attendence = new mongoose.Schema({
    date: {
        type: Date,
        required: [true, 'Date is required']

    },
    check_in: {
        type: Date,
        default: Date.now
    },
    check_out: {
        type: Date,
        required: [true, 'check_out time is required'],
        match: [/^([0-1]\d|2[0-3]):([0-5]\d)$/, 'Please provide time in HH:MM format']
    },
    status: {
        type: String,
        required: [true, 'status is required'],
        enum: {
            values: ['present', 'absent', 'leave'],
            message: '{VALUE} is not a valid status'
        }
    },
    employee_id: {
        type: mongoose.Types.ObjectId,
        ref: 'employees',
        unique: true
    }
}, {
    versionKey: false
})
const Attendences = mongoose.model('Attendence', Attendence)
module.exports = Attendences

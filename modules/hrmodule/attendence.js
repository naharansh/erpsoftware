const mongoose = require('mongoose')
const validation = require('validator')
const Attendence=new mongoose.Schema({
    date:{
        type:Date,
        required:[true,'Date is required']

    },
    check_in: {
    type:Date,
    required: [true, 'check_out time is required'],
    match: [/^([0-1]\d|2[0-3]):([0-5]\d)$/, 'Please provide time in HH:MM format']
},
   check_out: {
    type: Date,
    required: [true, 'check_out time is required'],
    match: [/^([0-1]\d|2[0-3]):([0-5]\d)$/, 'Please provide time in HH:MM format']
},
status:{
    type:String,
    required:[true,'status is required'],
    enum:{
        values:['present','absent','leave'],
        message: '{VALUE} is not a valid status'
    }
}
})
const Attendences = mongoose.model('Attendence', Attendence)
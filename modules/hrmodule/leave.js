const mongoose = require('mongoose')
const validation = require('validator')
const leaves=mongoose.Schema({
    START_DATE:{
        type:Date,
        required:[true,'starting_Date is required'],
        
    },
    END_DATE:{
        type:Date,
        required:[true,'end_date is required'],

    },
    status:{
        type:String,
        trim:true,
        enum:{
            values:['pending','accepted','success'],
            message:'Value does not match please check value'
        },
        required:[true,'Status is required']
        

    },
    reason:{
        type:String,
        trim:true,
        minlength:[3,'at least 3 length character is required'],
        required:[true,'reason is required'],

    },
    Type:{
        type:String,
        trim:true,
        enum:{
            values:['Sicked','paid','unpaid','halfday'],
            message:'Value does not match please check value'
        },
        required:[true,'Status is required']
        

    },
  employee_id: {
    type: mongoose.Types.ObjectId,
    ref: 'employee', // must exactly match your Employee model name
    required: true
  },

},{
    version:true
})

module.exports=mongoose.model('leaves',leaves)
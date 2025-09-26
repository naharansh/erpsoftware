const mongoose = require('mongoose')
const validation = require('validator')
const documents = mongoose.Schema({
    upload_time: {
        type: Date,
        required: [true, "Upload time is required"],
        default: Date.now,
        validate: {
            validator: function (value) {
                // Prevent future upload times
                return value <= new Date();
            },
            message: "Upload time cannot be in the future"
        }
    },
    uploaded_by: {
        type: String,
        required: [true, 'uploaded_by is required']
    },
    file_name: {
        type: String,
        required: [true, "File name is required"]
    },
    file_path: {
        type: String,
        required: [true, "File path is required"]
    },
    employee_id: {
        type: mongoose.Types.ObjectId,
        ref: 'employee', // must exactly match your Employee model name
        required: true
      }
})
const document=mongoose.model('documents',documents)
module.exports=document
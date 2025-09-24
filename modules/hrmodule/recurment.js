const mongoose = require('mongoose')
const validation = require('validator')
const recruitmentSchema = new mongoose.Schema({
    candidate_name: {
        type: String,
        required: [true, "Candidate name is required"],
        minlength: [3, "Candidate name must be at least 3 characters"],
        maxlength: [100, "Candidate name cannot exceed 100 characters"],
        trim: true,
        validate: {
            validator: function(v) {
                // Only alphabets, spaces, hyphens, apostrophes, and periods allowed
                return /^[a-zA-Z\s.'-]+$/.test(v);
            },
            message: "Candidate name must only contain alphabets and basic name characters"
        }
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true
    },
    phone_number: {
        type: String,
        required: true
    },
    applied_position: {
        type: String,
        required: true
    },
    application_date: {
        type: Date,
        default: Date.now
    },
   status:{
        type:String,
        trim:true,
        enum:{
            values:['success','processed','applied','interviewed'],
            message:'Value does not match please check value'
        },
        required:[true,'Status is required']
        

    },
});
const recrument=mongoose.model('recurment',recruitmentSchema)
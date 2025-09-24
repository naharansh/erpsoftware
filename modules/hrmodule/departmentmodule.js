const mongoose = require('mongoose')
const validation = require('validator')
const datas = new mongoose.Schema({
    departmentName: {
        type: String,
        required: true
    },
    departmentLocation: {
        type: String,
        required: true,
    }
},{
        versionKey:false
    })
const Department = mongoose.model('Department', datas);

module.exports =  Department
const mongoose = require('mongoose');
const validator = require('validator');

const payrollSchema = new mongoose.Schema({
  basic_salery: {
    type: Number,
    required: [true, 'basic_salery is required'],
    validate: {
      validator: function (val) {
        return val > 0; // salary must be positive
      },
      message: 'basic_salery must be a positive number'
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
      validator: function (val) {
        return val >= 0;
      },
      message: 'net_salery must be a valid number'
    }
  },
  allowences: {
    type: Number,
    required: [true, 'allowences is required'],
    default: 0.0,
    validate: {
      validator: function (val) {
        return val >= 0;
      },
      message: 'allowences must be a valid number'
    }
  },
  payment_date:{
    type:Date,
    required:[true,"Payment is required"],

  },
  employee_id:{
    type:mongoose.Types.ObjectId,
    ref: 'employee',
    required: true
  }
});

const Payroll = mongoose.model('Payroll', payrollSchema);
module.exports = Payroll;

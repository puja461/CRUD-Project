const mongoose = require('mongoose');

const studentSchema =new mongoose.Schema({
  name:{type:String,require:true},
   roll:{type:String,require:true,unique:true},
   createdAt: { type: Date, default: Date.now },
});

module.exports = studentSchema;
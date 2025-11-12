const mongoose = require('mongoose');

const teacherSchema =new mongoose.Schema({
  name:{type:String,require:true},
  sub:{type:String,require:true},
   id:{type:String,require:true,unique:true},
   createdAt: { type: Date, default: Date.now },
});

module.exports = teacherSchema;
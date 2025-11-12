const express = require('express');
const router = express.Router();
const {createStudentController} = require('./student.controller');

router.post('./create',createStudentController);

module.exports=router;
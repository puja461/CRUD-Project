const express = require('express');
const router = express.Router();
const {createTeacherController} = require('./teacher.controller');

router.post('./create',createTeacherController);

module.exports=router;
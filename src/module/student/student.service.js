const student = require('./student.model');

const createStudentService = async (name , roll , createdAt) => {
    const newStudent = await student.create({name , roll , createdAt});
     return newStudent;
};

module.exports = createStudentService;
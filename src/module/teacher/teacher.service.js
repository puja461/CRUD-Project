const teacher = require('./teacher.model');

const createTeacherService = async (name , id ,sub , createdAt) => {
    const newTeacher = await teacher.create({name ,  id ,sub , createdAt});
     return newTeacher;
};

module.exports = createTeacherService;
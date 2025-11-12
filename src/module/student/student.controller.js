const {createStudentServies} = require('./student.service');

const createStudentController = async(req,res) =>{
    try {
        const {name , roll , createdAt} =req.body;
        const newStudent = await createStudentServies({name , roll , createdAt});
        res.stutus(201).json({
            massage:'seccessfully',
            student:newStudent
        });
    } catch (error) {
        res.stutus(505).json({massage:'failed'});
    }
};

module.exports = createStudentController;
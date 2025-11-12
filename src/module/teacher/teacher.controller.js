const {createTeacherService} = require('./teacher.service');

const createTeacher = async (req , res) =>{
    try {
        const create = await createTeacherService(res.body);
   if (!create) {
     res.status(404).json({massage:"creation failed!"});
   } 
    res.status(200).json({massage:"created"});
} catch (error) {
    console.log("error");
    res.status(500).json({massage:"internal server is error"});
}
};

module.exports=createTeacher;
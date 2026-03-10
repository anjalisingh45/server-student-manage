import Student from "../models/studentModel.js";

const deleteStudent = async (req, res) => {

  try {

    await Student.findByIdAndDelete(req.params.id);

    res.json({ message: "Student deleted successfully" });

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};

export default deleteStudent;
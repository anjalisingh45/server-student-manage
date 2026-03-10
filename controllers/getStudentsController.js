import Student from "../models/studentModel.js";

const getStudents = async (req, res) => {

  try {

    const students = await Student.find();

    res.json(students);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};

export default getStudents;
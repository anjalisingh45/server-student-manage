import Student from "../models/studentModel.js";

const addStudent = async (req, res) => {

  try {

    const { name, email, age } = req.body;

    const student = await Student.create({
      name,
      email,
      age
    });

    res.status(201).json(student);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};

export default addStudent;
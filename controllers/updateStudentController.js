import Student from "../models/studentModel.js";

const updateStudent = async (req, res) => {

  try {

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(student);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};

export default updateStudent;
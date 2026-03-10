import express from "express";

import addStudent from "../controllers/addStudentController.js";
import getStudents from "../controllers/getStudentsController.js";
import updateStudent from "../controllers/updateStudentController.js";
import deleteStudent from "../controllers/deleteStudentController.js";

const router = express.Router();

router.get("/", getStudents);

router.post("/", addStudent);

router.put("/:id", updateStudent);

router.delete("/:id", deleteStudent);

export default router;
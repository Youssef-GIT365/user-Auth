import { body, validationResult } from "express-validator";
import { Course } from "../modules/courses.js";
import { SUCCES, FAIL, ERROR } from "../utils/httpstatustext.js";
import { asyncwrapper } from "../middlewarse/asyncwrapper.js";

const getcourse = asyncwrapper(async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    const error = new Error();
    error.message = "course not found";
    error.status = 404;
    return next(error);
    // return res
    //   .status(404)
    //   .json({ status: FAIL, data: { course: "course not found" } });
  }

  res.json({ status: SUCCES, data: { course } });
});
const Addcourse = [
  body("title").notEmpty().withMessage("title is required"),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    try {
      const newCourse = new Course(req.body);
      await newCourse.save();
      res.status(201).json({ status: SUCCES, data: { course: newCourse } });
    } catch (err) {
      res.status(500).json({ status: ERROR, data: { error: err.message } });
    }
  },
];
const Editcourse = async (req, res) => {
  try {
    const courseid = req.params.id;
    let updatedcourse = await Course.updateOne(
      { _id: courseid },
      {
        $set: { ...req.body },
      }
    );
    res.status(200).json(updatedcourse);
  } catch (err) {
    return res.json({ error: err });
  }
};
const Deletecourse = async (req, res) => {
  try {
    const courseId = req.params.id;

    // استخدام findByIdAndDelete يوفر لك الكائن المحذوف إذا احتجت إليه
    const course = await Course.findByIdAndDelete(courseId);

    if (!course) {
      return res.status(404).json({
        status: "fail",
        message: "لم يتم العثور على دورة بهذا المعرف",
      });
    }

    res.status(200).json({
      status: "success",
      message: "تم حذف الدورة بنجاح",
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message || "خطأ داخلي في الخادم",
    });
  }
};

const getAllCourse = async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
};

export { getcourse, Addcourse, Editcourse, Deletecourse, getAllCourse };

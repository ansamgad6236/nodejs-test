const Course = require("../models/course.model");
const httpStatus = require("../utiles/http.statueText");

async function getAllCourses(req, res) {
  const query = req.query;
  const limit = query.limit || 10;
  const page = query.page || 1;
  const skip = (page - 1) * limit;
  const courses = await Course.find({}, { __v: false }).limit(limit).skip(skip);
  res.json({ status: httpStatus.SUCCESS, data: { courses } });
}
async function getCourse(req, res) {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({
        status: httpStatus.FAIL,
        data: { course: "course not found" },
      });
    }
    return res
      .status(200)
      .json({ status: httpStatus.SUCCESS, data: { course } });
  } catch (e) {
    return res
      .status(400)
      .json({ status: httpStatus.ERROR, massage: e.message });
  }
}
async function Deleteall(req, res) {
  let courses = await Course.deleteMany();
  res.status(200).json({ status: httpStatus.SUCCESS, data: null });
}

async function deleteSingel(req, res) {
  await Course.findByIdAndDelete(req.params.courseId);
  res.status(200).json({ status: httpStatus.SUCCESS, data: null });
}
async function creatCourse(req, res) {
  const newCourse = new Course(req.body);
  await newCourse.save();
  res.status(201).json({ status: httpStatus.SUCCESS, data: { newCourse } });
}
async function updateCourse(req, res) {
  let course = await Course.findByIdAndUpdate(req.params.courseId, {
    $set: { ...req.body },
  });
  if (!course) {
    return res
      .status(404)
      .json({ status: httpStatus.FAIL, message: "not found" });
  }
  res.status(200).json({ status: httpStatus.SUCCESS, data: { course } });
}

module.exports = {
  getAllCourses,
  getCourse,
  Deleteall,
  deleteSingel,
  creatCourse,
  updateCourse,
};

const express = require("express");
const router = express.Router();
let controler = require("../controlers/courses.controler");
const verify = require("../middeleware/verify");
const role = require("../utiles/role");
const allowedTo = require("../middeleware/allowedTo");
router
  .route("/")
  .get(controler.getAllCourses)
  .post(verify, controler.creatCourse)
  .delete(controler.Deleteall);
router
  .route("/:courseId")
  .get(controler.getCourse)
  .delete(verify, allowedTo(role.ADMIN, role.MANEGER), controler.deleteSingel)
  .patch(controler.updateCourse);

module.exports = router;

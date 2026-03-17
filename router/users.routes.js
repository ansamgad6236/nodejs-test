const express = require("express");
const router = express.Router();
const multer = require("multer");
const httpStatus = require("../utiles/http.statueText");
const diskStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    console.log("File", file);
    cb(null, "uploads");
  },
  filename: function (req, file, cb) {
    const ext = file.mimetype.split("/")[1];
    const filename = `user-${Date.now()}.${ext}`;
    cb(null, filename);
  },
});

const fileFilter = (req, file, cb) => {
  const imageType = file.mimetype.split("/")[0];
  if (imageType !== "image") {
    return cb("must be upload image", false);
  }
  cb(null, true);
};
const upload = multer({
  storage: diskStorage,
  fileFilter: fileFilter,
});

const usersControler = require("../controlers/users.controler");
const verify = require("../middeleware/verify");

router.route("/").get(verify, usersControler.getAllUseres);

router
  .route("/register")
  .post(upload.single("avatar"), usersControler.register);

router.route("/login").post(usersControler.login);

module.exports = router;

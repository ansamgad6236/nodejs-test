const mongoose = require("mongoose");
const validator = require("validator");
const role = require("../utiles/role");
const userSchema = new mongoose.Schema({
  fristName: {
    type: String,
    require: true,
  },
  lastName: {
    type: String,
    require: true,
  },
  email: {
    type: String,
    require: true,
    unique: true,
    validate: [validator.isEmail, "fail must be email"],
  },
  password: {
    type: String,
    require: true,
  },
  token: {
    type: String,
  },
  role: {
    type: String,
    enum: [role.USER, role.ADMIN, role.MANEGER],
    default: role.USER,
  },
  avatar: {
    type: String,
    default: "uploads/profile.png",
  },
});

module.exports = mongoose.model("User", userSchema);

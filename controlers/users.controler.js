const User = require("../models/usesrs.model");
const generateJwt = require("../utiles/generate.jwt");
const httpStatus = require("../utiles/http.statueText");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function getAllUseres(req, res) {
  const users = await User.find({}, { __v: false, password: false });
  res.status(200).json({ status: httpStatus.SUCCESS, data: { users } });
}

async function register(req, res) {
  const { fristName, lastName, email, password, role } = req.body;

  const olduser = await User.findOne({ email: email });

  if (olduser) {
    return res
      .status(400)
      .json({ status: httpStatus.FAIL, message: "user is already exist" });
  }

  const hashedPassword = await bcrypt.hash(password, 8);

  let newUser = new User({
    fristName,
    lastName,
    email,
    password: hashedPassword,
    role,
    avatar: req.file.filename,
  });

  const token = await generateJwt({
    email: newUser.email,
    id: newUser._id,
    role: newUser.role,
  });

  newUser.token = token;

  await newUser.save();
  res.status(201).json({ status: httpStatus.SUCCESS, data: { newUser } });
}
async function login(req, res) {
  const { email, password } = req.body;
  if (!email && !password) {
    res
      .status(404)
      .json({ status: httpStatus.FAIL, message: "User Not Found" });
  }
  const user = await User.findOne({ email: email });
  if (!user) {
    res.status(500).json({
      status: httpStatus.ERROR,
      message: "eamil or password not correct",
    });
  }
  const Passwordmatched = await bcrypt.compare(password, user.password);
  if (user && Passwordmatched) {
    const token = await generateJwt({
      email: user.email,
      id: user._id,
      role: user.role,
    });
    res.status(200).json({ status: httpStatus.SUCCESS, data: { token } });
  } else {
    res.status(500).json({
      status: httpStatus.ERROR,
      message: "eamil or password not correct",
    });
  }
}

module.exports = {
  register,
  getAllUseres,
  login,
};

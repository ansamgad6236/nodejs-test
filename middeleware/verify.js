const jwt = require("jsonwebtoken");
const httpStatus = require("../utiles/http.statueText");
const verify = (req, res, next) => {
  const authHeader =
    req.headers["Authorization"] || req.headers["authorization"];
  if (!authHeader) {
    return res
      .status(401)
      .json({ status: httpStatus.ERROR, message: "token is required" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const currentUser = jwt.verify(token, process.env.jwtSecretKey);
    req.currentUser = currentUser;
    next();
  } catch (err) {
    return res.status(401).json({ err });
  }
};

module.exports = verify;

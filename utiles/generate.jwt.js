const jwt = require("jsonwebtoken");
module.exports = async (pyload) => {
  const token = await jwt.sign(pyload, process.env.jwtSecretKey, {
    expiresIn: "10m",
  });
  return token;
};

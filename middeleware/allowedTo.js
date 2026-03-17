const httpStatus = require("../utiles/http.statueText");
module.exports = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.currentUser.role)) {
      next(
        res.status(401).json({
          status: httpStatus.FAIL,
          message: "you dont have access in this req",
        }),
      );
    }
    next();
  };
};

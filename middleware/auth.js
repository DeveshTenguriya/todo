const jwt = require("jsonwebtoken");

function Authentication(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized access, please login first.",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({
      message: "unauthorized access, please login first.",
    });
  }
}

module.exports = Authentication;
// This middleware checks for a valid JWT token in the cookies and decodes it to attach user

const asyncHandler = require("express-async-handler");
const { verifyToken } = require("../utils/jwt");
const { failure } = require("../utils/apiResponse");
const supabase = require("../config/supabase");

// Protect routes — requires a valid Bearer token
const protect = asyncHandler(async (req, res, next) => {
  let token;
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  }

  if (!token) {
    return failure(res, 401, "Not authorized, no token provided");
  }

  try {
    const decoded = verifyToken(token);

    const { data: user, error } = await supabase
      .from("users")
      .select("id, name, email, role, phone, is_verified")
      .eq("id", decoded.id)
      .single();

    if (error || !user) {
      return failure(res, 401, "Not authorized, user not found");
    }

    req.user = user;
    next();
  } catch (err) {
    return failure(res, 401, "Not authorized, token invalid or expired");
  }
});

// Restrict to specific roles, e.g. authorize("admin")
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return failure(
        res,
        403,
        `Role '${req.user?.role || "unknown"}' is not allowed to access this resource`
      );
    }
    next();
  };
};

module.exports = { protect, authorize };

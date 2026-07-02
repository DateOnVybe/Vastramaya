const { failure } = require("../utils/apiResponse");

/**
 * validate(["field1", "field2"]) -> middleware that ensures those
 * fields exist and are non-empty in req.body.
 */
const validate = (requiredFields = []) => {
  return (req, res, next) => {
    const missing = requiredFields.filter((field) => {
      const value = req.body[field];
      return value === undefined || value === null || value === "";
    });

    if (missing.length > 0) {
      return failure(
        res,
        400,
        `Missing required field(s): ${missing.join(", ")}`
      );
    }
    next();
  };
};

module.exports = validate;

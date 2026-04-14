import { body, validationResult } from "express-validator";

// COMMON VALIDATION HANDLER
export const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }

  next();
};

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,30}$/;

// REGISTER VALIDATOR
export const registerValidator = [
  body("name")
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage("Name must be 3-30 characters"),

  body("email")
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage("Valid email required")
    .normalizeEmail(),

  body("password")
    .isLength({ min: 8, max: 30 })
    .withMessage("Password must be between 8 and 30 characters")
    .matches(passwordRegex)
    .withMessage(
      "Password must contain uppercase, lowercase, number, and special character",
    ),

  validate,
];

// LOGIN VALIDATOR
export const loginValidator = [
  body("email")
    .trim()
    .toLowerCase()
    .isEmail()
    .withMessage("Valid email required")
    .normalizeEmail(),

  body("password").trim().notEmpty().withMessage("Password is required"),

  validate,
];

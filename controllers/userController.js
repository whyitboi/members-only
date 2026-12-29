import { validationResult, matchedData, body } from "express-validator";
import { genPassword } from "../config/authentication/passwordUtils.js";
import * as userQuery from "../config/db/queries/users.js";

const validateUser = [
  body("first_name")
    .trim()
    .notEmpty()
    .withMessage("First name cannot be blank")
    .isLength({ min: 2, max: 100 })
    .withMessage("First name must be 2-100 characters"),
  body("last_name")
    .trim()
    .notEmpty()
    .withMessage("Last name cannot be blank")
    .isLength({ min: 2, max: 100 })
    .withMessage("Last name must be 2-100 characters"),
  body("email")
    .trim()
    .isEmail()
    .withMessage("Enter a valid email address")
    .bail()
    .toLowerCase()
    .custom(async (value) => {
      const user = await userQuery.getUserByEmail(value);
      if (user) {
        throw new Error("User with this email already exists");
      }
    }),
  body("password")
    .notEmpty()
    .withMessage("Password cannot be blank")
    .isStrongPassword()
    .withMessage(
      "Password needs at least 8 characters, with an uppercase letter, lowercaser letter, a number and a symbol",
    ),
  body("confirm_password").custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error("Passwords do not match");
    }
    return true;
  }),
];

export const getSignUp = (req, res) => {
  const page = req.app.locals.links.find((link) => link.text === "Sign-Up");
  res.render("sign-up", { title: page.text });
};

export const postSignUp = [
  validateUser,
  async (req, res) => {
    const page = req.app.locals.links.find(
      (link) => link.href === "/user/sign-up",
    );

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("sign-up", {
        title: page.text,
        formData: {
          first_name: req.body.first_name,
          last_name: req.body.last_name,
          email: req.body.email,
        },
        errors: errors.array(),
      });
    }

    const user = matchedData(req);
    const hashedPassword = await genPassword(user.password);

    try {
      await userQuery.insertUser(user, hashedPassword);
    } catch (error) {
      if (error.code === "23505") {
        return res.status(409).render("sign-up", {
          title: page.text,
          formData: {
            first_name: req.body.first_name,
            last_name: req.body.last_name,
            email: req.body.email,
          },
          errors: [{ msg: "User with this email already exists" }],
        });
      }
      throw error;
    }
    res.redirect("/login");
  },
];

export const getAddAdmin = (req, res) => {
  res.render("role", { title: "Admin" });
};

export const postAddAdmin = async (req, res) => {
  req.body.secret_passcode;
  if (req.body.secret_passcode !== process.env.ADMIN) {
    return res.render("role", { title: "Admin", errors: "Nope" });
  }

  await userQuery.updateUserRole(req.locals.user.id, "admin");
  res.render("/");
};

//can these be resused for member as well, if I can pass some text from whatever is clicked?

import { validationResult, matchedData, body } from "express-validator";
import { pool } from "../config/db/pool.js";
import { genPassword } from "../lib/passwordUtils.js";

const passwordValidator = [];
const validateUser = [
  body("first_name")
    .trim()
    .notEmpty()
    .withMessage("First name cannot be blank")
    .isLength({ min: 3, max: 20 })
    .withMessage("First name must be 3-20 characters"),
  body("last_name")
    .trim()
    .notEmpty()
    .withMessage("Last name cannot be blank")
    .isLength({ min: 3, max: 20 })
    .withMessage("Last name must be 3-20 characters"),
  body("email").custom(async (value) => {
    const user = await pool.query(`SELECT * FROM users WHERE email = $1`, [
      value,
    ]);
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
];

// export const getRegister = (req, res) => {
//   const page = req.app.locals.links.find((link) => link.text === "Sign-up");

//   res.render("sign-up", { title: page.text });
// };

// export const postRegister = [
//   validateUser,
//   async (req, res) => {
//     const page = req.app.locals.links.find((link) => link.href === "/register");

//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).render("register", {
//         title: page.text,
//         formData: { username: req.body.username },
//         errors: errors.array(),
//       });
//     }

//     const user = matchedData(req);
//     const hashedPassword = await genPassword(user.password);

//     try {
//       await pool.query(
//         "INSERT INTO users (username, password) VALUES ($1, $2)",
//         [user.username, hashedPassword],
//       );
//     } catch (error) {
//       if (error.code === "23505") {
//         return res.status(409).render("register", {
//           title: page.text,
//           errors: [{ msg: "Username already taken" }],
//         });
//       }
//       throw error;
//     }
//     res.redirect("/login");
//   },
// ];

import { validationResult, matchedData, body } from "express-validator";
import { pool } from "../config/db/pool.js";
import passport from "passport";
import { genPassword } from "../lib/passwordUtils.js";

const validateUser = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username cannot be blank")
    .isLength({ min: 3, max: 20 })
    .withMessage("Username must be 3-20 characters"),
  body("password")
    .notEmpty()
    .withMessage("Password cannot be blank")
    .isStrongPassword()
    .withMessage(
      "Password needs at least 8 characters, with an uppercase letter, lowercaser letter, a number and a symbol",
    ),
];
export const requireAuth = (req, res, next) => {
  if (req.isAuthnticated()) return next();
  res.redirect("/login");
};

export const getHome = (req, res) => {
  const page = req.app.locals.links.find((link) => link.href === "/");
  res.render("index", { title: page.text });
};

export const getLogin = (req, res) => {
  const page = req.app.locals.links.find((link) => link.text === "Login");

  //read passport messages then clear them
  const messages = req.session.messages ?? [];
  req.session.messages = [];

  res.render("login", { title: page.text, messages });
};

export const postLogin = [
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login",
    failureMessage: true,
  }),
];

export const getLogout = (req, res) => {
  req.logout((error) => {
    if (error) return next(error);
    res.redirect("/");
  });
};

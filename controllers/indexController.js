import passport from "passport";
import * as messageQuery from "../config/db/queries/messages.js";

export const requireAuth = (req, res, next) => {
  if (req.isAuthnticated()) return next();
  res.redirect("/login");
};

export const getHome = async (req, res) => {
  const page = req.app.locals.links.find((link) => link.href === "/");
  const messages = await messageQuery.getAllMessages();

  const role = req.user?.role;
  const isMember = role === "member" || role === "admin";
  const isAdmin = role === "admin";

  res.render("index", { title: page.text, messages, isMember, isAdmin });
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

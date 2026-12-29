import passport from "passport";

export const requireAuth = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  res.redirect("/login");
};

// export const requireAuth = (req, res, next) => {
//   if (req.isAuthnticated()) return next();
//   res.redirect("/login");
// };

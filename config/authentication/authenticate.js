import passport from "passport";

export const requireAuth = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  res.redirect("/login");
};

export const requireAdmin = (req, res, next) => {
  if (req.user?.role === "admin") return next();
  (res.status(403), send("Only admins can delete"));
};

import passport from "passport";
import LocalStrategy from "passport-local";
import * as userQuery from "../db/queries/users.js";
import bcrypt from "bcryptjs";

passport.use(
  new LocalStrategy(
    { usernameField: "email" },
    async (email, password, done) => {
      try {
        const user = await userQuery.getUserByEmail(email.trim().toLowerCase());

        if (!user) {
          return done(null, false, { message: "Invalid user" });
        }
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
          return done(null, false, { message: "Incorrect password" });
        }
        return done(null, user);
      } catch (error) {
        return done(error);
      }
    },
  ),
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});
passport.deserializeUser(async (id, done) => {
  try {
    const user = await userQuery.getUserById(id);
    done(null, user);
  } catch (error) {
    done(error);
  }
});

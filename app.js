import express from "express";
import session from "express-session";
import pgSession from "connect-pg-simple";
import { indexRouter } from "./routes/indexRouter.js";
import { userRouter } from "./routes/userRouter.js";
import { messageRouter } from "./routes/messageRouter.js";
import "./config/authentication/passport.js";
import { pool } from "./config/db/pool.js";
import path from "node:path";
import passport from "passport";

const sessionStore = pgSession(session);

/**
 * -------------- GENERAL SETUP ----------------
 */

// Create the Express application
const app = express();
const PORT = process.env.PORT ?? 3000;

//Set up views
app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

//setup public assets
const assetPath = path.join(import.meta.dirname, "public");
app.use(express.static(assetPath));

/**
 * -------------- SESSION SETUP ----------------
 */

app.use(
  session({
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    store: new sessionStore({ pool, createTableIfMissing: true }),
    cookie: { maxAge: 1000 * 60 * 60 }, //1 hr cookie
  }),
);
app.locals.links = [
  { text: "Home", href: "/" },
  { text: "Login", href: "/login" },
  { text: "Sign-Up", href: "/user/sign-up" },
  { text: "Message", href: "/message/new" },
];

/**
 * -------------- PASSPORT AUTHENTICATION ----------------
 */

app.use(passport.session());

//set user name
app.use((req, res, next) => {
  res.locals.user = req.user;
  next();
});

/**
 * -------------- ROUTES ----------------
 */

// Imports all of the routes from ./routes/index.js
app.use("/", indexRouter);
app.use("/user", userRouter);
app.use("/message", messageRouter);

/**
 * -------------- ERROR HANDLERS ----------------
 */
app.use((req, res) => {
  res.status(404).send("Page not found");
});
app.use((error, req, res, next) => {
  console.error(error);
  const status = error.statusCode || 500;
  const message =
    status === 500
      ? "Something went wrong. Please try again later."
      : error.message;
  res.status(status).send(message);
});

/**
 * -------------- SERVER ----------------
 */

// Server listens on http://localhost:3000
app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});

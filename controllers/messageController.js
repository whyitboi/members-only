import { validationResult, matchedData, body, param } from "express-validator";
import * as messageQuery from "../config/db/queries/messages.js";
const validateMessageId = [
  param("messageId").isInt({ min: 1, max: 2147483647 }).toInt(),
];
const validateMessage = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Message title cannot be empty")
    .isLength({ min: 3, max: 50 })
    .withMessage("Message title must be 3-50 characters"),
  body("text")
    .trim()
    .notEmpty()
    .withMessage("Message text cannot be empty")
    .isLength({ max: 255 })
    .withMessage("Message text must be 0-255 characters"),
];

export const getAddNewMessage = (req, res) => {
  const page = req.app.locals.links.find((link) => link.text === "Message");
  res.render("new", { title: page.text });
};

export const postAddNewMessage = [
  validateMessage,
  async (req, res) => {
    const page = req.app.locals.links.find((link) => link.text === "Message");
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).render("new", {
        title: page.text,
        formData: { title: req.body.title, text: req.body.text },
        errors: errors.array(),
      });
    }

    const { title, text } = matchedData(req);
    const userId = req.user?.id;

    await messageQuery.insertMessage({ title, text, userId });

    res.redirect("/");
  },
];

export const postDeleteMessage = [
  validateMessageId,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).send("Something went wrong");

    const { messageId } = matchedData(req);
    await messageQuery.deleteMessage(messageId);
    res.redirect("/");
  },
];

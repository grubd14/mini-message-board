import { Router } from "express";
import newMessageRouter from "./messageRouter.js";

const indexRouter = Router();

export const messages = [
  {
    text: "Hi there!",
    user: "Amanda",
    added: new Date(),
  },
  {
    text: "Hello world!",
    user: "Charles",
    added: new Date(),
  },
];

indexRouter.get("/", (request, response) => {
  // Changed res to response
  response.render("index", { title: "Mini Messageboard", messages: messages });
});


export default indexRouter;

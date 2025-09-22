import { response, Router } from "express";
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

indexRouter.get("/message/:id", (request, response) => {
  const id = request.params.id
  const message  = messages[id]
  if (!message) {
    response.send("Message Not Found!!!")
  }
  response.render("messageDetails", {message})
})

export default indexRouter;

import { Router } from "express";
import { messages } from "./indexRouter.js";
const newMessageRouter = Router();

newMessageRouter.get("/", (request,response) => {
  response.render("form")
})

newMessageRouter.post("/", (request, response) => {
  const messageText = request.body.message;
  const messageUser = request.body.author;
  messages.push({text: messageText, user: messageUser, added: new Date()})
  response.redirect("/")
})

export default newMessageRouter;

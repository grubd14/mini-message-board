import {newMessage, validatingInput} from "../controllers/messageController.js";
import { Router } from "express";

const newMessageRouter = Router();

newMessageRouter.get("/", (request,response) => {
  response.render("form")
})

newMessageRouter.post("/", validatingInput, newMessage) 

export  {newMessageRouter};
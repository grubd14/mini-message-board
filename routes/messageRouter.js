import {newMessage} from "../controllers/messageController.js";
import { Router } from "express";

const newMessageRouter = Router();

newMessageRouter.get("/", (request,response) => {
  response.render("form")
})

newMessageRouter.post("/", newMessage) 

export  {newMessageRouter};
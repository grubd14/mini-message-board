import { getMessages , searchMessage} from "../controllers/indexController.js";
import { Router } from "express";
const indexRouter = Router();


indexRouter.get("/", getMessages)

indexRouter.get("/message/:id", searchMessage)


export default indexRouter;

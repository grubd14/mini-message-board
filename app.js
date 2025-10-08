import express from "express";
const app = express();
import indexRouter from "./routes/indexRouter.js";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
import { newMessageRouter } from "./routes/messageRouter.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

//middleware to parse the date from "form" view
app.use(express.urlencoded({extended: true}))
app.use("/", indexRouter);
app.use("/new", newMessageRouter);
app.use("/message", indexRouter)


app.set("views", path.join(__dirname, "views")); // Corrected path.join
app.set("view engine", "ejs");


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`"express app- listening on port ${PORT}"`);
});



import express from "express";
const app = express();
import indexRouter from "./routes/indexRouter.js";
import { messages } from "./routes/indexRouter.js"; // Import messages
import path from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use("/", indexRouter);

app.set("views", path.join(__dirname, "views")); // Corrected path.join
app.set("view engine", "ejs");

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`"express app- listening on port ${PORT}"`);
});

app.get("/", (request, response) => {
  // Changed res to response
  response.render("index", { title: "Mini Messageboard", messages: messages });
});

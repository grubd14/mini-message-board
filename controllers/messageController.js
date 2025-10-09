import queries from "../db/queries.js";
import { validationResult, body} from "express-validator";
const db = queries;

const usernameLengthError = "must be less than 30 characters"
const messageLengthError = "must be less than 255 characters"

const validatingInput = [
    body("author")
        .trim()
        .notEmpty().withMessage("Username is required!")
        .isLength({ max: 30 }).withMessage(`Username ${usernameLengthError}`),
    body("message")
        .trim()
        .notEmpty().withMessage("Message text is required!")
        .isLength({ max: 255 }).withMessage(`Text: ${messageLengthError}`)
];

async function newMessage(request, response) {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
      return response.status(400).render( "form" , {
        errors: errors.array()
      })
    }

    const messageText = request.body.message;
    const messageUser = request.body.author;
    await db.createNewMessages(messageText, messageUser);
    response.redirect("/")
    }


export { newMessage, validatingInput }
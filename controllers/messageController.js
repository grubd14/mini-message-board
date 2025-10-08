import queries from "../db/queries.js";

const db = queries;


async function newMessage(request, response) {
  const messageText = request.body.message;
  const messageUser = request.body.author;
  await db.createNewMessages(messageText, messageUser);
//   messages.push({text: messageText, user: messageUser, added: new Date()})
  response.redirect("/")
}


export  { newMessage}
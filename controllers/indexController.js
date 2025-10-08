import queries from "../db/queries.js";

const db = queries


async function getMessages(request, response) {
    const messages = await db.getAllMessages()
    console.log(messages)
    response.render("index", { title: "Mini Messageboard", messages: messages });
}

async function searchMessage(request, response) {
    const messageId = request.params.id
    const result = await db.getMessage(messageId)
    const message = result[0]
    console.log(message)
    if (!message) {
        return response.send("Message Not Found!!!")
    }
    response.render("messageDetails", { message , messageId})
}

export { getMessages, searchMessage }

import pool from "../db/pool.js"


async function getAllMessages() {
    const {rows} = await pool.query("SELECT * FROM messages")
    return rows
}

async function createNewMessages(messageText, messageUser) {
    const {rows} = await pool.query("INSERT INTO messages (text, username) VALUES ($1, $2)", [messageText, messageUser])
    return rows
}

async function getMessage(messageId) {
    const {rows} = await pool.query("SELECT * FROM messages WHERE id = $1", [messageId])
    return rows
} 

export default {getAllMessages, createNewMessages, getMessage}
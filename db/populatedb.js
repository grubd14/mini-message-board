#! /usr/bin/env node

import { Client } from "pg";
import env from "dotenv"


env.config()


const SQL = `
CREATE TABLE IF NOT EXISTS messages (
    id SERIAL PRIMARY KEY,
    text TEXT NOT NULL,
    username VARCHAR(100) NOT NULL,
    added TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
);

ALTER SEQUENCE messages_id_seq RESTART WITH 0;

INSERT INTO messages (text, username) VALUES
  ('Hello world!', 'alice'),
  ('How are you?', 'bob'),
  ('This is a test message.', 'charlie'),
  ('Welcome to the board!', 'dave'),
  ('Random thoughts...', 'eve'),
  ('Another message here.', 'frank'),
  ('Let code!', 'grace'),
  ('Good morning!', 'heidi'),
  ('What up?', 'ivan'),
  ('Have a great day!', 'judy');
`;

async function main() {
    console.log("seeding...")
    const client = new Client({
        connectionString: process.env.CONNECTION_STRING
    })
    await client.connect()
    await client.query(SQL)
    await client.end()
    console.log("done")
}

main()
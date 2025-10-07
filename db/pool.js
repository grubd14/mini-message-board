//necessary connection information

import { Pool } from "pg";
import env from "dotenv"

env.config()

const pool = new Pool({
    host: process.env.HOSTNAME, 
    user: process.env.USERNAME, 
    database: process.env.DATABASE,
    password: process.env.PASSWORD,
    port: process.env.PORT 
})


export default pool;
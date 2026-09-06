import database from "../database/db.js";

export async function createUserTable() {
  try {
    const query = `
        CREATE TABLE IF NOT EXISTS users (
            id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
            name VARCHAR(100) NOT NULL CHECK (char_length(name) >= 3),
            email VARCHAR(100) UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role VARCHAR(10) DEFAULT 'User' CHECK (role IN ('User', 'Admin')),
            avatar JSONB DEFAULT NULL,
            reset_password_token TEXT DEFAULT NULL,
            reset_password_expire TIMESTAMP DEFAULT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        ALTER TABLE users
          ADD COLUMN IF NOT EXISTS google_id VARCHAR(255) UNIQUE,
          ALTER COLUMN password DROP NOT NULL;
        ALTER TABLE users
          ADD COLUMN IF NOT EXISTS is_verified BOOLEAN DEFAULT FALSE;
    `;
    await database.query(query);
  } catch (error) {
    console.error("❌ Failed To Create Users Table.", error);
    process.exit(1);
  }
}
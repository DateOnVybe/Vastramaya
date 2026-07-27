import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import database from "../database/db.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value;
        const googleId = profile.id;
        const name = profile.displayName;

        // 1. Already linked via google_id
        let result = await database.query("SELECT * FROM users WHERE google_id = $1", [googleId]);
        if (result.rows.length > 0) {
          return done(null, result.rows[0]);
        }

        // 2. Existing account with same email — link it
        result = await database.query("SELECT * FROM users WHERE email = $1", [email]);
        if (result.rows.length > 0) {
          const linked = await database.query(
            "UPDATE users SET google_id = $1 WHERE email = $2 RETURNING *",
            [googleId, email]
          );
          return done(null, linked.rows[0]);
        }

        // 3. Brand new user
        const created = await database.query(
          `INSERT INTO users (name, email, google_id, is_verified)
           VALUES ($1, $2, $3, true) RETURNING *`,
          [name, email, googleId]
        );
        return done(null, created.rows[0]);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

export default passport;
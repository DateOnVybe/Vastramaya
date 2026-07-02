const WebSocket = require("ws");

const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.warn(
    "⚠️  SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing in .env — Supabase calls will fail."
  );
}

// Server-side client using the SERVICE ROLE key (bypasses RLS).
// Never expose this key to the frontend — only use it in this backend.
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: { persistSession: false, autoRefreshToken: false },
      realtime: {
      transport: WebSocket,
    },
  }
);

module.exports = supabase;

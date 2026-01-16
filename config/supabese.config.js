const { createClient } = require("@supabase/supabase-js");

const SUPABASE_URL = "https://mdhxyludfbjxcpwvjjnc.supabase.co";
const SUPABASE_KEY = "sb_publishable_tUfw8TMgKrYxnzPL_RJTyA_JH3Edu3a";

if (!SUPABASE_URL || !SUPABASE_KEY) {
  throw new Error("SUPABASE_URL or SUPABASE_KEY is missing in .env");
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
module.exports = supabase;

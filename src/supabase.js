import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qhmoirjpmvzftvgpvbhm.supabase.co";
const supabaseKey = "sb_publishable__3d4YZUZRy8XLT34wkJE3A_3W8cbEQO";

export const myDatabase = createClient(
  supabaseUrl,
  supabaseKey
);
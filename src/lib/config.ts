// Next.js copies NEXT_PUBLIC_ values into the app when it is built, so each
// name has to be written out in full here.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** The Supabase connection details, or null if they have not been added yet. */
export const supabaseConfig = url && key ? { url, key } : null;

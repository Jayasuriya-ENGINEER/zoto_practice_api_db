
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();
//to connect the supabase , we need supabase packages and url and passkey from the .env file

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
    throw new Error('Missing Supabase environment variables');
    //means if any one of them is missing we jus through an error in processing
}

const supabase = createClient(
    supabaseUrl,
    supabaseKey
    //now successfully created a client to access the db
);

module.exports = supabase;
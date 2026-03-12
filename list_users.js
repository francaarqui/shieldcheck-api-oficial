const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config();

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function listUsers() {
    const { data, error } = await supabase
        .from('users')
        .select('id, email, name, plan');

    if (error) {
        console.error('Erro:', error);
    } else {
        console.log(JSON.stringify(data, null, 2));
    }
}

listUsers();
